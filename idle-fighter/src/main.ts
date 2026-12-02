import "./style.css";
import {Application, Assets, type Texture} from "pixi.js";
import {world} from "./world/world";
import {Player} from "./world/player/player";
import {Background} from "./world/background/background";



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
const texture = await Assets.load<Texture>(
    "/assets/player/Pink_Monster/Pink_Monster_Run_6.png"
);
const player = new Player(texture);
world.addChild(player);




//Movement
type DirectionKey = "rightKey" | "leftKey" | "upKey" | "downKey";

export const keyState: Record<DirectionKey, boolean> = {
    rightKey: false,
    leftKey: false,
    upKey: false,
    downKey: false
};


const arrowKeyMap: Record<string, DirectionKey> = {
    ArrowRight: "rightKey",
    ArrowLeft: "leftKey",
    ArrowUp: "upKey",
    ArrowDown: "downKey",
    KeyD: "rightKey",
    KeyA: "leftKey",
    KeyW: "upKey",
    KeyS: "downKey"
};

window.addEventListener("keydown", (event) => {
    const directionKey = arrowKeyMap[event.code];
    if (directionKey) {
        keyState[directionKey] = true;
    }
});

window.addEventListener("keyup", (event) => {
    const directionKey = arrowKeyMap[event.code];
    if (directionKey) {
        keyState[directionKey] = false;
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


