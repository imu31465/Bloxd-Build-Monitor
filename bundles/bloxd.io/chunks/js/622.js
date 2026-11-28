export const id = 622;
export const ids = [622];
export const modules = {
  53978: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      installImageBitmapTextureLoader: () => Ct
    });
    var dt = bt(41702),
      qt = bt(53984),
      Kt = bt(4431);

    function Wt(tt, jt) {
      if ("string" === typeof tt) {
        const bt = (0, Kt.g)(tt);
        return bt ? new Blob([(0, Kt.b)(bt.base64)], {
          type: bt.mimeType || jt
        }) : null
      }
      return tt instanceof Blob ? tt : new Blob([tt], {
        type: jt
      })
    }
    const Dt = function(tt, jt, bt, dt) {
      let Kt, Dt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
        Qt = arguments.length > 5 ? arguments[5] : void 0,
        Ct = arguments.length > 6 ? arguments[6] : void 0;
      try {
        Kt = Wt(tt, Dt)
      } catch {
        Kt = null
      }
      return Kt ? (createImageBitmap(Kt, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none",
        ...Qt
      }).then((tt => {
        jt(tt)
      }), (() => {
        (0, qt.h)(tt, jt, bt, dt, Dt, Qt, Ct)
      })), null) : (0, qt.h)(tt, jt, bt, dt, Dt, Qt, Ct)
    };
    let Qt = "idle";

    function Ct() {
      "idle" === Qt && "function" === typeof createImageBitmap && (Qt = "pending", async function() {
        const tt = document.createElement("canvas");
        tt.width = 1, tt.height = 2;
        const jt = tt.getContext("2d");
        if (!jt) throw new Error("2d context unavailable");
        jt.fillStyle = "#f00", jt.fillRect(0, 0, 1, 1), jt.fillStyle = "#0f0", jt.fillRect(0, 1, 1, 1);
        const bt = Wt(tt.toDataURL(), "");
        if (!bt) throw new Error("toDataURL did not produce a base64 data URL");
        const dt = await createImageBitmap(bt, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: "flipY"
        });
        jt.drawImage(dt, 0, 0);
        const qt = jt.getImageData(0, 0, 1, 1).data;
        return qt[1] > qt[0]
      }().catch((() => (Qt = "idle", !1))).then((tt => {
        "pending" === Qt && (Qt = "concluded"), tt && (dt.e.loadImage = Dt)
      })))
    }
  },
  53984: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt.h,
      h: () => dt.q
    });
    var dt = bt(41846);
    (0, dt.v)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);