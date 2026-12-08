export const id = 666;
export const ids = [666];
export const modules = {
  57685: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      installImageBitmapTextureLoader: () => wP
    });
    var AP = RP(44422),
      fP = RP(57690),
      sP = RP(5370);

    function SP(PP, JP) {
      if ("string" === typeof PP) {
        const RP = (0, sP.i)(PP);
        return RP ? new Blob([(0, sP.c)(RP.base64)], {
          type: RP.mimeType || JP
        }) : null
      }
      return PP instanceof Blob ? PP : new Blob([PP], {
        type: JP
      })
    }
    const GP = function(PP, JP, RP, AP) {
      let sP, GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        lP = arguments.length > 5 ? arguments[5] : void 0,
        wP = arguments.length > 6 ? arguments[6] : void 0;
      try {
        sP = SP(PP, GP)
      } catch {
        sP = null
      }
      return sP ? (createImageBitmap(sP, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...lP
      }).then((PP => {
        JP(PP)
      }), (() => {
        (0, fP.d)(PP, JP, RP, AP, GP, lP, wP)
      })), null) : (0, fP.d)(PP, JP, RP, AP, GP, lP, wP)
    };
    let lP = "idle";

    function wP() {
      "idle" === lP && "function" === typeof createImageBitmap && (lP = "pending", async function() {
        const PP = document.createElement("canvas");
        PP.width = 1, PP.height = 2;
        const JP = PP.getContext("2d");
        if (!JP) throw new Error("2d context unavailable");
        JP.fillStyle = "#f00", JP.fillRect(0, 0, 1, 1), JP.fillStyle = "#0f0", JP.fillRect(0, 1, 1, 1);
        const RP = SP(PP.toDataURL(), "");
        if (!RP) throw new Error("toDataURL did not produce a base64 data URL");
        const AP = await createImageBitmap(RP, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        JP.drawImage(AP, 0, 0);
        const fP = JP.getImageData(0, 0, 1, 1).data;
        return fP[1] > fP[0]
      }().catch((() => (lP = "idle", !1))).then((PP => {
        "pending" === lP && (lP = "concluded"), PP && (AP.e.loadImage = GP)
      })))
    }
  },
  57690: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP.h,
      d: () => AP.q
    });
    var AP = RP(44591);
    (0, AP.v)()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);