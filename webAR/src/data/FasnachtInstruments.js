export const fasnachtInstruments = [
    {
        id: "basel-drum",
        type: "SOURCE:MESH",
        path: "/virtulearn-media/music/3d/basel-drum.glb",

        imageAR: {
            targetPath: "/targets/instruments.mind",
            scaleMultiplier: 0.75,
        },

        audio:{
            type: "SOURCE:AUDIO",
            path: "/virtulearn-media/music/audios/basel-drum.mp3"

        },
        translations: {
            de: {
                name: "Basler Trommel",
                description: "Die Basler Trommel ist ein traditionelles Schlaginstrument der Basler Fasnacht. Zusammen mit dem Piccolo prägt sie die Musik der Cliquen. Die Hörprobe wurde bereitgestellt von den Naarebaschi.",
                longDescription: `Die Basler Trommel hat eine lange Tradition, deren Wurzeln in der Militärmusik liegen. Bereits im 16. Jahrhundert spielte das Trommeln im Basler Zunftwesen eine wichtige Rolle. Eine der ältesten erhaltenen Basler Trommeln stammt aus dem Jahr 1571.

Typisch für die Basler Trommel sind ihre beiden Trommelfelle, die durch Seile gespannt werden, sowie ihre schwarz-weissen Spannreifen. Gespielt wird sie mit zwei hölzernen Schlegeln. Während früher hauptsächlich Tierfelle verwendet wurden, kommen heute meist Kunststofffelle zum Einsatz.

In den 1920er-Jahren entwickelte Fritz Berger, auch bekannt als «Drummel-Doggter», die Trommelnotenschrift weiter und verhalf dem Basler Trommeln zu internationaler Bekanntheit. Bis heute wird die Trommelkunst in den Trommelschulen der Fasnachtscliquen weitergegeben. Die Basler Trommel ist aber nicht nur an der Fasnacht zu hören, sondern auch bei anderen Basler Traditionen wie dem Vogel Gryff.`,
            },
            en: {
                name: "Basel Drum",
                description: "The Basel drum is a traditional percussion instrument of Basel Fasnacht. Together with the piccolo, it is central to the music performed by Cliques. The Audio sample was provided by Naarebaschi.",
                longDescription: `The Basel drum has a long tradition rooted in military music. As early as the 16th century, drumming played an important role in Basel's guild traditions. One of the oldest surviving Basel drums dates back to 1571.

The Basel drum is characterised by its two rope-tensioned drumheads and its black-and-white rims. It is played with two wooden drumsticks. While animal skins were traditionally used for the drumheads, synthetic materials are now more common.

In the 1920s, Fritz Berger, also known as the «Drummel-Doggter» (Drum Doctor), further developed the drum notation system and helped Basel drumming gain international recognition. To this day, the art of drumming is passed on through the drumming schools of the Fasnacht cliques. The Basel drum can be heard not only during Fasnacht but also at other traditional Basel events, such as the Vogel Gryff.`,

            }
        }
    },
    {
        id: "piccolo",
        type: "SOURCE:MESH",
        path: "/virtulearn-media/music/3d/piccolo.glb",

        imageAR: {
            targetPath: "/targets/instruments.mind",
        },

        audio:{
            type: "SOURCE:AUDIO",
            path: "/virtulearn-media/music/audios/piccolo-solo.mp3",

        },
        translations: {
            de: {
                name: "Piccolo",
                description: "Das Piccolo ist ein kleines Blasinstrument mit einem hohen, durchdringenden Klang. Es wird an der Basler Fasnacht zusammen mit der Basler Trommel gespielt.  Die Hörprobe wurde bereitgestellt von den Naarebaschi.",
                longDescription: `Das Piccolo ist eine kleine Querflöte mit einem hohen, durchdringenden Klang. Die Tradition des Pfeifens hat, ähnlich wie das Basler Trommeln, ihre Wurzeln in der Militärmusik. Im Laufe des 19. Jahrhunderts gewann das Piccolo an der Basler Fasnacht zunehmend an Bedeutung.

Das Basler Piccolo besitzt sechs Klappen und sechs Grifflöcher. Traditionell wird es aus Holz gefertigt. In den 1960er-Jahren wurde das Instrument durch den Basler Instrumentenbauer Erwin Oesch weiterentwickelt. Dabei entstanden zwei bekannte Modelle: das «Basler Dybli» für höhere Stimmlagen und das «Spezial» mit einem kräftigeren Klang in tieferen Tonlagen.

Während früher hauptsächlich Militärmärsche und Volksmelodien gespielt wurden, umfasst das Repertoire heute auch moderne und mehrstimmige Kompositionen. Eine besondere Tradition ist das Laterneneinpfeifen am Sonntagabend vor der Fasnacht, bei dem die Cliquen ihre Laternen zu Piccoloklängen in die Innenstadt bringen.`,
            },
            en: {
                name: "Piccolo",
                description: "The piccolo is a small wind instrument with a high-pitched, distinctive sound. During Basel Fasnacht, it is played together with the Basel drum. The Audio sample was provided by Naarebaschi.",
                longDescription: `The piccolo is a small transverse flute with a high, penetrating sound. Like Basel drumming, the tradition of piccolo playing has its roots in military music. During the 19th century, the piccolo became increasingly important at the Basel Fasnacht.

The Basel piccolo has six keys and six finger holes. It is traditionally made of wood. In the 1960s, the instrument was further developed by Basel instrument maker Erwin Oesch. This resulted in two well-known models: the «Basler Dybli» for higher registers and the «Spezial», which produces a fuller sound in lower registers.

While military marches and folk melodies were predominantly played in the past, today's repertoire also includes modern compositions and arrangements with multiple melodic parts. A special tradition is the «Laterneneinpfeifen» on the Sunday evening before Fasnacht, when the cliques carry their lanterns into the city centre accompanied by the sound of piccolos.`,
            }
        }
    }
];
