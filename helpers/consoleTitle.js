export default function consoleTitle(
    title,
    fontStyle = "bold",
    fontSize = 30,
    paddingTop = 0,
    paddingBottom = 0,
    paddingRight = 0,
    paddingLeft = 0,
    background = "",
    color = "",
) {
    const top = "\n".repeat(paddingTop);
    const bottom = "\n".repeat(paddingBottom);
    const left = " ".repeat(paddingLeft);
    const right = " ".repeat(paddingRight);

    console.log(
        `${top}%c${left}${title}${right}`,
        `
            display: inline-block;
            font-weight: ${fontStyle}; 
            font-size: ${fontSize}px;
            color: ${color};
            background: ${background};
        `,
        `${bottom}`,
    );
}
