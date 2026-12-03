import "./style.css";
import {Application, Assets, type Texture, TextureStyle} from "pixi.js";
import {world} from "./world/world";
import {Player} from "./world/player/player";
import {Background} from "./world/background/background";
import {keyState, arrowKeyMap} from "./world/player/input";

TextureStyle.defaultOptions.scaleMode = "nearest";


// Create a new application
const app = new Application();
export {app};
await app.init({
    height: 540,
    width: 960,
    background: 0x183828
});
document.body.appendChild(app.canvas);



//Container
app.stage.addChild(world);

//Background
const background = new Background();
background.createBackground();
world.addChild(background);
const offsetX = background.width / 2;
const offsetY = background.height / 2;
background.position.set(-offsetX, -offsetY);

//Player
const textureRun = await Assets.load<Texture>(
    "/assets/player/Pink_Monster/Pink_Monster_Run_6.png"
);
const textureIdle = await Assets.load<Texture>(
    "/assets/player/Pink_Monster/Pink_Monster_Idle_4.png"
);
const player = new Player(textureRun, textureIdle);
world.addChild(player);


window.addEventListener("keydown", (event) => {
    const directionKey = arrowKeyMap[event.code];
    if (directionKey) {
        keyState[directionKey] = true;
        player.runAnimation();
    }
});

window.addEventListener("keyup", (event) => {
    const directionKey = arrowKeyMap[event.code];
    if (directionKey) {
        keyState[directionKey] = false;
        player.idleAnimation();
    }
});

//Setting positions
world.position.set(app.screen.width / 2, app.screen.height / 2);
player.position.set(0, 0);


app.ticker.add((ticker) => {
    const dt = ticker.deltaMS / 1000;
    player.updatePlayerPosition(dt, keyState);
    world.x = app.screen.width / 2 - player.x;
    world.y = app.screen.height / 2 - player.y;
});


