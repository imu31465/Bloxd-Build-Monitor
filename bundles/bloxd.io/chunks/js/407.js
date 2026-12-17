export const id = 407;
export const ids = [407];
export const modules = {
  66363: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      installImageBitmapTextureLoader: () => wU
    });
    var nU = eU(43426),
      FU = eU(43622);
    (0, FU.r)();
    var OU = eU(6323);

    function pU(UU, jU) {
      if ("string" === typeof UU) {
        const eU = (0, OU.k)(UU);
        return eU ? new Blob([(0, OU.d)(eU.base64)], {
          type: eU.mimeType || jU
        }) : null
      }
      return UU instanceof Blob ? UU : new Blob([UU], {
        type: jU
      })
    }
    const KU = function(UU, jU, eU, nU) {
      let OU, KU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        TU = arguments.length > 5 ? arguments[5] : void 0,
        wU = arguments.length > 6 ? arguments[6] : void 0;
      try {
        OU = pU(UU, KU)
      } catch {
        OU = null
      }
      return OU ? (createImageBitmap(OU, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...TU
      }).then((UU => {
        jU(UU)
      }), (() => {
        (0, FU.p)(UU, jU, eU, nU, KU, TU, wU)
      })), null) : (0, FU.p)(UU, jU, eU, nU, KU, TU, wU)
    };
    let TU = "idle";

    function wU() {
      "idle" === TU && "function" === typeof createImageBitmap && (TU = "pending", async function() {
        const UU = document.createElement("canvas");
        UU.width = 1, UU.height = 2;
        const jU = UU.getContext("2d");
        if (!jU) throw new Error("2d context unavailable");
        jU.fillStyle = "#f00", jU.fillRect(0, 0, 1, 1), jU.fillStyle = "#0f0", jU.fillRect(0, 1, 1, 1);
        const eU = pU(UU.toDataURL(), "");
        if (!eU) throw new Error("toDataURL did not produce a base64 data URL");
        const nU = await createImageBitmap(eU, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        jU.drawImage(nU, 0, 0);
        const FU = jU.getImageData(0, 0, 1, 1).data;
        return FU[1] > FU[0]
      }().catch((() => (TU = "idle", !1))).then((UU => {
        "pending" === TU && (TU = "concluded"), UU && (nU.c.loadImage = KU)
      })))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);