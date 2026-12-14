export const id = 377;
export const ids = [377];
export const modules = {
  64066: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      installImageBitmapTextureLoader: () => oT
    });
    var dT = NT(41186),
      yT = NT(41358);
    (0, yT.p)();
    var rT = NT(5755);

    function xT(TT, wT) {
      if ("string" === typeof TT) {
        const NT = (0, rT.n)(TT);
        return NT ? new Blob([(0, rT.c)(NT.base64)], {
          type: NT.mimeType || wT
        }) : null
      }
      return TT instanceof Blob ? TT : new Blob([TT], {
        type: wT
      })
    }
    const YT = function(TT, wT, NT, dT) {
      let rT, YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        GT = arguments.length > 5 ? arguments[5] : void 0,
        oT = arguments.length > 6 ? arguments[6] : void 0;
      try {
        rT = xT(TT, YT)
      } catch {
        rT = null
      }
      return rT ? (createImageBitmap(rT, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...GT
      }).then((TT => {
        wT(TT)
      }), (() => {
        (0, yT.k)(TT, wT, NT, dT, YT, GT, oT)
      })), null) : (0, yT.k)(TT, wT, NT, dT, YT, GT, oT)
    };
    let GT = "idle";

    function oT() {
      "idle" === GT && "function" === typeof createImageBitmap && (GT = "pending", async function() {
        const TT = document.createElement("canvas");
        TT.width = 1, TT.height = 2;
        const wT = TT.getContext("2d");
        if (!wT) throw new Error("2d context unavailable");
        wT.fillStyle = "#f00", wT.fillRect(0, 0, 1, 1), wT.fillStyle = "#0f0", wT.fillRect(0, 1, 1, 1);
        const NT = xT(TT.toDataURL(), "");
        if (!NT) throw new Error("toDataURL did not produce a base64 data URL");
        const dT = await createImageBitmap(NT, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        wT.drawImage(dT, 0, 0);
        const yT = wT.getImageData(0, 0, 1, 1).data;
        return yT[1] > yT[0]
      }().catch((() => (GT = "idle", !1))).then((TT => {
        "pending" === GT && (GT = "concluded"), TT && (dT.e.loadImage = YT)
      })))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);