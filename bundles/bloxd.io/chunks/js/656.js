export const id = 656;
export const ids = [656];
export const modules = {
  56460: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      installImageBitmapTextureLoader: () => oF
    });
    var KF = IF(43343),
      sF = IF(56463),
      AF = IF(5021);

    function uF(FF, cF) {
      if ("string" === typeof FF) {
        const IF = (0, AF.k)(FF);
        return IF ? new Blob([(0, AF.d)(IF.base64)], {
          type: IF.mimeType || cF
        }) : null
      }
      return FF instanceof Blob ? FF : new Blob([FF], {
        type: cF
      })
    }
    const iF = function(FF, cF, IF, KF) {
      let AF, iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        bF = arguments.length > 5 ? arguments[5] : void 0,
        oF = arguments.length > 6 ? arguments[6] : void 0;
      try {
        AF = uF(FF, iF)
      } catch {
        AF = null
      }
      return AF ? (createImageBitmap(AF, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...bF
      }).then((FF => {
        cF(FF)
      }), (() => {
        (0, sF.g)(FF, cF, IF, KF, iF, bF, oF)
      })), null) : (0, sF.g)(FF, cF, IF, KF, iF, bF, oF)
    };
    let bF = "idle";

    function oF() {
      "idle" === bF && "function" === typeof createImageBitmap && (bF = "pending", async function() {
        const FF = document.createElement("canvas");
        FF.width = 1, FF.height = 2;
        const cF = FF.getContext("2d");
        if (!cF) throw new Error("2d context unavailable");
        cF.fillStyle = "#f00", cF.fillRect(0, 0, 1, 1), cF.fillStyle = "#0f0", cF.fillRect(0, 1, 1, 1);
        const IF = uF(FF.toDataURL(), "");
        if (!IF) throw new Error("toDataURL did not produce a base64 data URL");
        const KF = await createImageBitmap(IF, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        cF.drawImage(KF, 0, 0);
        const sF = cF.getImageData(0, 0, 1, 1).data;
        return sF[1] > sF[0]
      }().catch((() => (bF = "idle", !1))).then((FF => {
        "pending" === bF && (bF = "concluded"), FF && (KF.e.loadImage = iF)
      })))
    }
  },
  56463: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.h,
      g: () => KF.o
    });
    var KF = IF(43507);
    (0, KF.w)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);