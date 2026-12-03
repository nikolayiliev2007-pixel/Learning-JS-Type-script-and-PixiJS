import {Container, Texture, AnimatedSprite} from "pixi.js";
import { playerAnimation } from "./playerAnimation";




export class Player extends Container {

    //Animations
    private animationRun: AnimatedSprite;
    private animationIdle: AnimatedSprite;
    constructor(textureRun: Texture, textureIdle: Texture) {
        super();
        this.animationRun = playerAnimation(textureRun, 6);
        this.animationIdle = playerAnimation(textureIdle, 4);
        
        this.addChild(this.animationRun);
        this.addChild(this.animationIdle);


        this.animationRun.animationSpeed = 0.15;
        this.animationIdle.animationSpeed = 0.15;
        this.addChild(this.animationRun);
        this.addChild(this.animationIdle);

        this.animationIdle.play();
        this.animationRun.visible = false;
        this.animationIdle.visible = true;

    }
    runAnimation() {
        this.animationRun.visible = true;
        this.animationIdle.visible = false;
        this.animationRun.play();
        this.animationIdle.stop();
    }
    idleAnimation() {
        this.animationRun.visible = false;
        this.animationIdle.visible = true;
        this.animationRun.stop();
        this.animationIdle.play();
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



