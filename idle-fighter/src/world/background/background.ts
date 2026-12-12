import {Container, Sprite, Texture, TextureStyle} from "pixi.js";

TextureStyle.defaultOptions.scaleMode = "nearest";

export class Background extends Container {

    private tileSize = 64;
    private readonly textures: Texture[];
    constructor(_textures: Texture[]) {
        super();
        this.textures = _textures;
    }
    

    createBackground()
    {
        const rows = 10;
        const cols = 10;
        const scaleFactor = 4;
        this.tileSize *= scaleFactor;
        
        for (let row = -rows; row < rows; row++) {
            for (let col = -cols; col < cols; col++) {
                const textureIndex = Math.floor(Math.random() * this.textures.length);
                const sprite = new Sprite(this.textures[textureIndex]);
                sprite.scale.set(scaleFactor);
                sprite.x = col * this.tileSize;
                sprite.y = row * this.tileSize;
                this.addChild(sprite);
            }
        }
    }
}