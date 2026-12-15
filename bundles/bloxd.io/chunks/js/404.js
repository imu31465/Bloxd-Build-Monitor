export const id = 404;
export const ids = [404];
export const modules = {
  66257: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      installImageBitmapTextureLoader: () => pD
    });
    var kD = FD(43161),
      sD = FD(43347);
    (0, sD.v)();
    var UD = FD(5965);

    function xD(DD, JD) {
      if ("string" === typeof DD) {
        const FD = (0, UD.k)(DD);
        return FD ? new Blob([(0, UD.b)(FD.base64)], {
          type: FD.mimeType || JD
        }) : null
      }
      return DD instanceof Blob ? DD : new Blob([DD], {
        type: JD
      })
    }
    const dD = function(DD, JD, FD, kD) {
      let UD, dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        uD = arguments.length > 5 ? arguments[5] : void 0,
        pD = arguments.length > 6 ? arguments[6] : void 0;
      try {
        UD = xD(DD, dD)
      } catch {
        UD = null
      }
      return UD ? (createImageBitmap(UD, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...uD
      }).then((DD => {
        JD(DD)
      }), (() => {
        (0, sD.p)(DD, JD, FD, kD, dD, uD, pD)
      })), null) : (0, sD.p)(DD, JD, FD, kD, dD, uD, pD)
    };
    let uD = "idle";

    function pD() {
      "idle" === uD && "function" === typeof createImageBitmap && (uD = "pending", async function() {
        const DD = document.createElement("canvas");
        DD.width = 1, DD.height = 2;
        const JD = DD.getContext("2d");
        if (!JD) throw new Error("2d context unavailable");
        JD.fillStyle = "#f00", JD.fillRect(0, 0, 1, 1), JD.fillStyle = "#0f0", JD.fillRect(0, 1, 1, 1);
        const FD = xD(DD.toDataURL(), "");
        if (!FD) throw new Error("toDataURL did not produce a base64 data URL");
        const kD = await createImageBitmap(FD, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        JD.drawImage(kD, 0, 0);
        const sD = JD.getImageData(0, 0, 1, 1).data;
        return sD[1] > sD[0]
      }().catch((() => (uD = "idle", !1))).then((DD => {
        "pending" === uD && (uD = "concluded"), DD && (kD.d.loadImage = dD)
      })))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);