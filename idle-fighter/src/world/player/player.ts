import {Container, Rectangle, Sprite, Texture, TextureStyle} from "pixi.js";

TextureStyle.defaultOptions.scaleMode = "nearest";



export class Player extends Container {
    constructor(texture: Texture) {
        super();

        const frame = new Texture({
            source: texture.source,
            frame: new Rectangle(0, 0, texture.height, texture.height)
        });
        const playerSprite = new Sprite(frame);
        playerSprite.scale.set(1.5);
        this.addChild(playerSprite);
    }

    //movement
    private readonly playerSpeedVector = 150;

    updatePlayerPosition(dt: number,keyState: Record<string, boolean>) {
        let moveX = 0;
        let moveY = 0;
        if (keyState.rightKey) moveX += 1;
        if (keyState.leftKey) moveX -= 1;
        if (keyState.downKey) moveY += 1;
        if (keyState.upKey) moveY -= 1;
    
        const length = Math.hypot(moveX, moveY);
        if (length > 0) 
        {
            moveX /= length;
            moveY /= length;
        }
        this.x += moveX * this.playerSpeedVector * dt;
        this.y += moveY * this.playerSpeedVector * dt;

        moveX = 0;
        moveY = 0;
    }

}



