export const id = 626;
export const ids = [626];
export const modules = {
  54477: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      installImageBitmapTextureLoader: () => vC
    });
    var oC = lC(42401),
      aC = lC(54484),
      PC = lC(4656);

    function AC(CC, DC) {
      if ("string" === typeof CC) {
        const lC = (0, PC.d)(CC);
        return lC ? new Blob([(0, PC.b)(lC.base64)], {
          type: lC.mimeType || DC
        }) : null
      }
      return CC instanceof Blob ? CC : new Blob([CC], {
        type: DC
      })
    }
    const KC = function(CC, DC, lC, oC) {
      let PC, KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        LC = arguments.length > 5 ? arguments[5] : void 0,
        vC = arguments.length > 6 ? arguments[6] : void 0;
      try {
        PC = AC(CC, KC)
      } catch {
        PC = null
      }
      return PC ? (createImageBitmap(PC, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...LC
      }).then((CC => {
        DC(CC)
      }), (() => {
        (0, aC.d)(CC, DC, lC, oC, KC, LC, vC)
      })), null) : (0, aC.d)(CC, DC, lC, oC, KC, LC, vC)
    };
    let LC = "idle";

    function vC() {
      "idle" === LC && "function" === typeof createImageBitmap && (LC = "pending", async function() {
        const CC = document.createElement("canvas");
        CC.width = 1, CC.height = 2;
        const DC = CC.getContext("2d");
        if (!DC) throw new Error("2d context unavailable");
        DC.fillStyle = "#f00", DC.fillRect(0, 0, 1, 1), DC.fillStyle = "#0f0", DC.fillRect(0, 1, 1, 1);
        const lC = AC(CC.toDataURL(), "");
        if (!lC) throw new Error("toDataURL did not produce a base64 data URL");
        const oC = await createImageBitmap(lC, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        DC.drawImage(oC, 0, 0);
        const aC = DC.getImageData(0, 0, 1, 1).data;
        return aC[1] > aC[0]
      }().catch((() => (LC = "idle", !1))).then((CC => {
        "pending" === LC && (LC = "concluded"), CC && (oC.e.loadImage = KC)
      })))
    }
  },
  54484: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC.i,
      d: () => oC.n
    });
    var oC = lC(42585);
    (0, oC.q)()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);