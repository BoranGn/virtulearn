import {executeQuery} from "./VitrivrService";

export async function searchMedia(searchText) {
            const query = createQuery(searchText);
            const response = await executeQuery(query);
    console.log("Vitrivr response:", response);
    console.log("Retrievables:", response.retrievables);

            const media = [];
            const seenUrls = new Set();

            for (const result of response.retrievables) {
                let type = result.type;
                let path = result.descriptors["file.path"];

                if (type === "SEGMENT") {
                    const parent = result.relationship?.partOf;

                    if (!parent) {
                        continue;
                    }
                    type = parent.type;
                    path = parent.descriptors["file.path"];
                }
                if (!path) {
                    continue;
                }
                const relativePath = path.split("/virtulearn-media/")[1];

                if (!relativePath) {
                    continue;
                }

                const url = "/virtulearn-media/" + relativePath;

                if (seenUrls.has(url)) {
                    continue;
                }
                seenUrls.add(url);

                media.push({
                    type: type,
                    path: url
                });
                if (media.length >= 20) {
                    break;
                }
            }
            return media;
}

function createQuery(text) {
    return {
        inputs: {
            txt: {
                type: "TEXT",
                data: text
            }
        },
        operations: {
            clip: {
                field: "clip",
                inputs: {
                    txt: "txt"
                },
                parameters: {
                    limit: "50"
                }
            },
            ocr: {
                field: "ocr",
                inputs: {
                    txt: "txt"
                },
                parameters: {
                    limit: "50"
                }
            },
            aggregator: {
                factory: "WeightedScoreFusion",
                inputs: {
                    in0: "clip",
                    in1: "ocr"
                },
                parameters: {
                    weights: "0.7,0.3",
                    p: "1",
                    normalize: "true"
                }
            },
            relations: {
                factory: "RelationExpander",
                inputs: {
                    in: "aggregator"
                },
                parameters: {
                    outgoing: "partOf"
                }
            },
            filelookup: {
                factory: "FieldLookup",
                inputs: {
                    in: "relations"
                },
                parameters: {
                    field: "file",
                    keys: "path"
                }
            },
            parentlookup: {
                factory: "ObjectFieldLookup",
                inputs: {
                    in: "filelookup"
                },
                parameters: {
                    field: "file",
                    predicates: "partOf",
                    keys: "path"
                }
            }
        },
        output: "parentlookup"
    };
}