const cutSceneImagesObject = import.meta.glob('./Images/CutScenes/*.{png,webp,jpg,jpeg}', {eager: true, query: '?url', import: 'default',});

function framesConverter(cutsceneNumber, descriptions = {}){
    const prefix = `./Images/CutScenes/CutScene${cutsceneNumber}-`;

    const cutSceneObjAsListPairs = Object.entries(cutSceneImagesObject);

    const filteredFrames = cutSceneObjAsListPairs.filter(([path]) => path.startsWith(prefix));

    const listOfObjFrames = filteredFrames.map((pair) => {
                                    const [path, imgPath] = pair;
                                    const number = Number(path.slice(prefix.length, path.lastIndexOf('.')));
                                    return { number, imgPath };
                                });
                            

    const ordered = listOfObjFrames.sort((a,b) => a.number - b.number);

    if (ordered.length === 0) {
        throw new Error(`No images found for CutScene${cutsceneNumber}`);
    }

    return Object.fromEntries(ordered.map(({ number, imgPath }, index) => [index, { imgPath, alt: descriptions[number] ?? '' }]))

}

export const CutScenesList = {
    //Example of final object format: 'beggining': { 0: {imgPath: '', alt:''}, 1: {imgPath: '', alt:''}, nextStage: "Stage1Start", nextNumber: null }, 
    //(NextNumber controls the next World level)
    'beginning': {  ...framesConverter(1, { 1: 'A hooded figure stands with open arms in front of a column of fire', 
                                        }
                    ),
                    nextStage: "Stage1Start",
                    nextNumber: null,
                }
}