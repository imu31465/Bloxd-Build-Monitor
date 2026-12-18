export const id = 410;
export const ids = [410];
export const modules = {
  65822: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      installImageBitmapTextureLoader: () => se
    });
    var Me = Ne(42992),
      qe = Ne(43191);
    (0, qe.v)();
    var ye = Ne(6260);

    function Ye(ee, Pe) {
      if ("string" === typeof ee) {
        const Ne = (0, ye.j)(ee);
        return Ne ? new Blob([(0, ye.c)(Ne.base64)], {
          type: Ne.mimeType || Pe
        }) : null
      }
      return ee instanceof Blob ? ee : new Blob([ee], {
        type: Pe
      })
    }
    const te = function(ee, Pe, Ne, Me) {
      let ye, te = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        le = arguments.length > 5 ? arguments[5] : void 0,
        se = arguments.length > 6 ? arguments[6] : void 0;
      try {
        ye = Ye(ee, te)
      } catch {
        ye = null
      }
      return ye ? (createImageBitmap(ye, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...le
      }).then((ee => {
        Pe(ee)
      }), (() => {
        (0, qe.r)(ee, Pe, Ne, Me, te, le, se)
      })), null) : (0, qe.r)(ee, Pe, Ne, Me, te, le, se)
    };
    let le = "idle";

    function se() {
      "idle" === le && "function" === typeof createImageBitmap && (le = "pending", async function() {
        const ee = document.createElement("canvas");
        ee.width = 1, ee.height = 2;
        const Pe = ee.getContext("2d");
        if (!Pe) throw new Error("2d context unavailable");
        Pe.fillStyle = "#f00", Pe.fillRect(0, 0, 1, 1), Pe.fillStyle = "#0f0", Pe.fillRect(0, 1, 1, 1);
        const Ne = Ye(ee.toDataURL(), "");
        if (!Ne) throw new Error("toDataURL did not produce a base64 data URL");
        const Me = await createImageBitmap(Ne, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Pe.drawImage(Me, 0, 0);
        const qe = Pe.getImageData(0, 0, 1, 1).data;
        return qe[1] > qe[0]
      }().catch((() => (le = "idle", !1))).then((ee => {
        "pending" === le && (le = "concluded"), ee && (Me.b.loadImage = te)
      })))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);