import {Container, Sprite, Texture, TextureStyle} from "pixi.js";

TextureStyle.defaultOptions.scaleMode = "nearest";

export class Background extends Container {
    private decorations: Texture[];

    constructor(_decorations: Texture[], ) {
        super();
       
        this.decorations = _decorations;

    }
    

    decorationSpawner()
    {   
       
        const numberOfDecorations = Math.floor(Math.random() * 10) + 5; // Random number between 5 and 15
        for (let i = 0; i < numberOfDecorations; i++) {
            const textureIndex = Math.floor(Math.random() * this.decorations.length);
            const sprite = new Sprite(this.decorations[textureIndex]);
            sprite.x = Math.floor(Math.random() * (1000- sprite.width));
            sprite.y = Math.floor(Math.random() * (600 - sprite.height));

            if (Math.hypot(sprite.x, sprite.y) > 150) {
                this.addChild(sprite);
            }
            
        }
        
    }
}