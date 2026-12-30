import Image from "next/image";
import type { Content, Figure as FigureName } from "@/content/types";

function Architecture({ d }: { d: Content["figures"]["architecture"] }) {
    const list = (items: string[]) => (
        <ul>
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
    return (
        <div className="arch">
            <div className="node arch-browser">{d.browser}</div>
            <div className="down" aria-hidden="true" />
            <div className="arch-server">
                <div className="node node-main">
                    <strong>{d.server}</strong>
                    {list(d.serverParts)}
                </div>
                <div className="node arch-db">{d.db}</div>
            </div>
            <div className="arch-paths">
                <div>
                    <div className="down">
                        <span>{d.viaNative}</span>
                    </div>
                    <div className="node node-main">
                        <strong>{d.native}</strong>
                        {list(d.nativeParts)}
                    </div>
                    <div className="down" aria-hidden="true" />
                    <div className="node">{list(d.nativeTargets)}</div>
                </div>
                <div>
                    <div className="down down-long">
                        <span>{d.viaSsh}</span>
                    </div>
                    <div className="node">{list(d.sshTargets)}</div>
                </div>
            </div>
        </div>
    );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
    return (
        <table>
            <thead>
                <tr>
                    {head.map((cell) => (
                        <th key={cell} scope="col">
                            {cell}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map(([first, ...rest]) => (
                    <tr key={first}>
                        <th scope="row">{first}</th>
                        {rest.map((cell, i) => (
                            <td key={i}>{cell}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export function Figure({ name, figures }: { name: FigureName; figures: Content["figures"] }) {
    return (
        <figure className={`figure figure-${name}`}>
            {name === "architecture" && <Architecture d={figures.architecture} />}
            {name === "stateDecision" && <Table {...figures.stateDecision} />}
            {name === "versions" && <Table {...figures.versions} />}
            {name === "dbOutage" && <Table {...figures.dbOutage} />}
            {(name === "diagnosticScreens" || name === "broadcastScreen" || name === "productScreens") && (
                <div className="screens">
                    {figures[name].items.map((item) => (
                        <div key={item.src}>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                            <a href={item.src}>
                                <Image src={item.src} width={item.width} height={item.height} sizes="(max-width: 900px) 100vw, 800px" alt={item.alt} />
                                <span>
                                    {figures[name].open}
                                    <span className="sr-only"> ({item.title})</span>
                                </span>
                            </a>
                        </div>
                    ))}
                </div>
            )}
            <figcaption>{figures[name].caption}</figcaption>
        </figure>
    );
}
