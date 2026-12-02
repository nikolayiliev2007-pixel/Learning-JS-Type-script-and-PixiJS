type DirectionKey = "rightKey" | "leftKey" | "upKey" | "downKey";

export const keyState: Record<DirectionKey, boolean> = {
    rightKey: false,
    leftKey: false,
    upKey: false,
    downKey: false
};


export const arrowKeyMap: Record<string, DirectionKey> = {
    ArrowRight: "rightKey",
    ArrowLeft: "leftKey",
    ArrowUp: "upKey",
    ArrowDown: "downKey",
    KeyD: "rightKey",
    KeyA: "leftKey",
    KeyW: "upKey",
    KeyS: "downKey"
};