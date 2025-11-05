console.log("🎬 Movie Project: 'Kantara' Started...");

setTimeout(() => {
    console.log(" Step 1: Script Writing for 'Kantara' Completed!");
    console.log(" Director: Rishab Shetty");
    console.log(" Lead Actor: Rishab Shetty as Shiva");
    console.log(" Music: B. Ajaneesh Loknath");
    console.log(" Location: Coastal Karnataka Forest Region");

    let scene = 1;
    const totalScenes = 4;

    const shooting = setInterval(() => {
        console.log(` Shooting Scene ${scene}...`);

        if (scene === 1) {
            console.log(" Scene 1: Kambala Race Practice");
            console.log(" Dialogue: 'Ee bhoomi namma taayi, adakke namma pranavannu kodbeku!' (This land is our mother, we must give our life for it!)");
        }

        if (scene === 2) {
            console.log(" Scene 2: Forest Spirit Scene");
            console.log(" Dialogue: 'Devaru iddaane, avanige kaala bandre avanu barthaane!' (God exists, and he comes when the time is right!)");
        }

        if (scene === 3) {
            console.log(" Scene 3: Conflict Between Man and Nature");
            console.log(" Dialogue: 'Nature doesn’t need humans, humans need nature!'");
        }

        if (scene === 4) {
            console.log(" Scene 4: Divine Transformation of Shiva");
            console.log(" Dialogue: 'Daiva ninna kadege karethane... ninna hesaralli horaadbeku!' (The divine calls you... you must fight in his name!)");
        }

        scene++;


        if (scene > totalScenes) {
            clearInterval(shooting);
            console.log(" All Scenes of 'Kantara' Shot Successfully!");


            setTimeout(() => {
                console.log(" Step 3: Editing, Background Score & VFX Completed!");
                console.log(" Step 4: Movie 'Kantara' Released Worldwide!");
                console.log(" Blockbuster Hit — Celebrated Across India!");
                console.log(" End Credits: Rishab Shetty Thanks the Divine Power and His Village.");
            }, 3000);
        }
    }, 3000);
}, 2000);