import {Container, Rectangle, Sprite, Texture, AnimatedSprite} from "pixi.js";

export class Player extends Container {
    constructor(texture: Texture) {
        super();


        const textureHeight = texture.height;
        const frames: Texture[] = [];
        for (let i = 0; i < 6; i++)
        {
            const frame = new Texture({
            source: texture.source,
            frame: new Rectangle(i * textureHeight, 0, textureHeight, textureHeight)
            });
            frames.push(frame);
        }

        const animation = new AnimatedSprite(frames);
        animation.scale.set(1.5);
        animation.anchor.set(0.5, 0.5);
        this.addChild(animation);

        animation.animationSpeed = 0.15;
        this.addChild(animation);
        animation.play();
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
    }

}



