export const id = 666;
export const ids = [666];
export const modules = {
  57458: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      installImageBitmapTextureLoader: () => re
    });
    var le = je(44300),
      Me = je(57462),
      ae = je(5354);

    function Re(ee, Qe) {
      if ("string" === typeof ee) {
        const je = (0, ae.h)(ee);
        return je ? new Blob([(0, ae.d)(je.base64)], {
          type: je.mimeType || Qe
        }) : null
      }
      return ee instanceof Blob ? ee : new Blob([ee], {
        type: Qe
      })
    }
    const ne = function(ee, Qe, je, le) {
      let ae, ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Ye = arguments.length > 5 ? arguments[5] : void 0,
        re = arguments.length > 6 ? arguments[6] : void 0;
      try {
        ae = Re(ee, ne)
      } catch {
        ae = null
      }
      return ae ? (createImageBitmap(ae, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Ye
      }).then((ee => {
        Qe(ee)
      }), (() => {
        (0, Me.d)(ee, Qe, je, le, ne, Ye, re)
      })), null) : (0, Me.d)(ee, Qe, je, le, ne, Ye, re)
    };
    let Ye = "idle";

    function re() {
      "idle" === Ye && "function" === typeof createImageBitmap && (Ye = "pending", async function() {
        const ee = document.createElement("canvas");
        ee.width = 1, ee.height = 2;
        const Qe = ee.getContext("2d");
        if (!Qe) throw new Error("2d context unavailable");
        Qe.fillStyle = "#f00", Qe.fillRect(0, 0, 1, 1), Qe.fillStyle = "#0f0", Qe.fillRect(0, 1, 1, 1);
        const je = Re(ee.toDataURL(), "");
        if (!je) throw new Error("toDataURL did not produce a base64 data URL");
        const le = await createImageBitmap(je, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        Qe.drawImage(le, 0, 0);
        const Me = Qe.getImageData(0, 0, 1, 1).data;
        return Me[1] > Me[0]
      }().catch((() => (Ye = "idle", !1))).then((ee => {
        "pending" === Ye && (Ye = "concluded"), ee && (le.c.loadImage = ne)
      })))
    }
  },
  57462: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.j,
      d: () => le.p
    });
    var le = je(44462);
    (0, le.u)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);