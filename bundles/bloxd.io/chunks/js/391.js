export const id = 391;
export const ids = [391];
export const modules = {
  65111: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      installImageBitmapTextureLoader: () => HO
    });
    var kO = EO(42102),
      LO = EO(42300);
    (0, LO.u)();
    var zO = EO(5745);

    function nO(OO, yO) {
      if ("string" === typeof OO) {
        const EO = (0, zO.l)(OO);
        return EO ? new Blob([(0, zO.e)(EO.base64)], {
          type: EO.mimeType || yO
        }) : null
      }
      return OO instanceof Blob ? OO : new Blob([OO], {
        type: yO
      })
    }
    const dO = function(OO, yO, EO, kO) {
      let zO, dO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        BO = arguments.length > 5 ? arguments[5] : void 0,
        HO = arguments.length > 6 ? arguments[6] : void 0;
      try {
        zO = nO(OO, dO)
      } catch {
        zO = null
      }
      return zO ? (createImageBitmap(zO, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...BO
      }).then((OO => {
        yO(OO)
      }), (() => {
        (0, LO.r)(OO, yO, EO, kO, dO, BO, HO)
      })), null) : (0, LO.r)(OO, yO, EO, kO, dO, BO, HO)
    };
    let BO = "idle";

    function HO() {
      "idle" === BO && "function" === typeof createImageBitmap && (BO = "pending", async function() {
        const OO = document.createElement("canvas");
        OO.width = 1, OO.height = 2;
        const yO = OO.getContext("2d");
        if (!yO) throw new Error("2d context unavailable");
        yO.fillStyle = "#f00", yO.fillRect(0, 0, 1, 1), yO.fillStyle = "#0f0", yO.fillRect(0, 1, 1, 1);
        const EO = nO(OO.toDataURL(), "");
        if (!EO) throw new Error("toDataURL did not produce a base64 data URL");
        const kO = await createImageBitmap(EO, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        yO.drawImage(kO, 0, 0);
        const LO = yO.getImageData(0, 0, 1, 1).data;
        return LO[1] > LO[0]
      }().catch((() => (BO = "idle", !1))).then((OO => {
        "pending" === BO && (BO = "concluded"), OO && (kO.d.loadImage = dO)
      })))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);