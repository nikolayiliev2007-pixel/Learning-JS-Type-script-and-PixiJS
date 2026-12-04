import {Rectangle, Texture, AnimatedSprite} from "pixi.js";


export function playerAnimation(texture: Texture, frameCount: number): AnimatedSprite {
        
        const textureHeight = texture.height;
        const textureWidth = texture.width;
        const frames: Texture[] = [];
        for (let i = 0; i < frameCount; i++)
        {
            const frame = new Texture({
            source: texture.source,
            frame: new Rectangle(i * textureWidth/ frameCount, 0, textureWidth/ frameCount, textureHeight)
            });
            frames.push(frame);
        }

        const animation = new AnimatedSprite(frames);
        animation.scale.set(1.5);
        animation.anchor.set(0.5, 0.5);
        animation.animationSpeed = 0.15;
        return animation;
}