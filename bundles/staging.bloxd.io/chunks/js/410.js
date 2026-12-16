export const id = 410;
export const ids = [410];
export const modules = {
  66737: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      installImageBitmapTextureLoader: () => MI
    });
    var pI = iI(43495),
      rI = iI(43674);
    (0, rI.r)();
    var mI = iI(6252);

    function EI(II, JI) {
      if ("string" === typeof II) {
        const iI = (0, mI.m)(II);
        return iI ? new Blob([(0, mI.d)(iI.base64)], {
          type: iI.mimeType || JI
        }) : null
      }
      return II instanceof Blob ? II : new Blob([II], {
        type: JI
      })
    }
    const gI = function(II, JI, iI, pI) {
      let mI, gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        wI = arguments.length > 5 ? arguments[5] : void 0,
        MI = arguments.length > 6 ? arguments[6] : void 0;
      try {
        mI = EI(II, gI)
      } catch {
        mI = null
      }
      return mI ? (createImageBitmap(mI, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...wI
      }).then((II => {
        JI(II)
      }), (() => {
        (0, rI.o)(II, JI, iI, pI, gI, wI, MI)
      })), null) : (0, rI.o)(II, JI, iI, pI, gI, wI, MI)
    };
    let wI = "idle";

    function MI() {
      "idle" === wI && "function" === typeof createImageBitmap && (wI = "pending", async function() {
        const II = document.createElement("canvas");
        II.width = 1, II.height = 2;
        const JI = II.getContext("2d");
        if (!JI) throw new Error("2d context unavailable");
        JI.fillStyle = "#f00", JI.fillRect(0, 0, 1, 1), JI.fillStyle = "#0f0", JI.fillRect(0, 1, 1, 1);
        const iI = EI(II.toDataURL(), "");
        if (!iI) throw new Error("toDataURL did not produce a base64 data URL");
        const pI = await createImageBitmap(iI, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        JI.drawImage(pI, 0, 0);
        const rI = JI.getImageData(0, 0, 1, 1).data;
        return rI[1] > rI[0]
      }().catch((() => (wI = "idle", !1))).then((II => {
        "pending" === wI && (wI = "concluded"), II && (pI.e.loadImage = gI)
      })))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);