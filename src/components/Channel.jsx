import React, { useEffect, useState } from "react";
import Video from "./Video";
import jsonCDAta from "../chennal.json";
import { CiMenuKebab } from "react-icons/ci";

export default function Channel() {
    const [selectChannel, setSelectChannel] = useState("");
    const [hashCode, setHashCode] = useState(window.location.hash);

    // Hash অনুযায়ী Channel Select
    const loadChannel = () => {
        const hash = window.location.hash.replace("#", "");

        if (hash) {
            const channel = jsonCDAta.find(
                (item) => item.username === hash
            );

            if (channel) {
                setSelectChannel(channel.live);
                setHashCode(window.location.hash);
                return;
            }
        }

        // Default প্রথম Channel
        if (jsonCDAta.length > 0) {
            setSelectChannel(jsonCDAta[0].live);
            window.location.hash = jsonCDAta[0].username;
            setHashCode(window.location.hash);
        }
    };

    useEffect(() => {
        loadChannel();

        const handleHashChange = () => {
            loadChannel();
        };

        window.addEventListener("hashchange", handleHashChange);

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
        };
    }, []);

    const mirrorVinChannel = (username, tv) => {
        setSelectChannel(tv);
        window.location.hash = username;
        setHashCode("#" + username);
        setTimeout(() => {
            window.location.reload();
        }, 500);

    };
    return (
        <>
            <div id={window.location.hash.replace("#", "")}>
                <Video data={selectChannel} />
            </div>

            <div className="w100">
                <h2
                    style={{
                        textAlign: "center",
                        margin: "20px 0",
                    }}
                >
                    Channel
                </h2>

                <hr />

                <div className="flex center medel wrap">
                    {jsonCDAta.map((item, index) => (
                        <div
                            key={index}
                            className={`channel flex center medel ${hashCode === "#" + item.username
                                ? "active"
                                : ""
                                }`}
                            onClick={() =>
                                mirrorVinChannel(
                                    item.username,
                                    item.live
                                )
                            }
                        >
                            <img
                                className="channel-img"
                                src={item.icon}
                                alt={item.name}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}