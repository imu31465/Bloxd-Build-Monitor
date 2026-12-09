export const id = 278;
export const ids = [278];
export const modules = {
  39826: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      capturePreviewPicture: () => Pe,
      holdPreviewsLow: () => Ae,
      openLiveFigure: () => Ne,
      pageRenderBackend: () => ie,
      rasterNametag: () => oe.rasterNametag,
      yoursOnly: () => Ke
    });
    var le = je(37185),
      Me = je(37179),
      ae = je(4908),
      Re = je(5616),
      ne = je(39420),
      Ye = je(39435),
      re = je(39439),
      oe = je(39446);
    const Ke = !0;

    function ie() {
      return "js"
    }

    function Ae() {
      return () => {}
    }

    function we() {
      return new Promise((ee => {
        requestAnimationFrame((() => {
          ee()
        }))
      }))
    }
    const fe = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function Ne(ee, Qe, je, oe) {
      let Ke;
      try {
        Ke = Me.f.openCharacter(ee, "player")
      } catch (ce) {
        return console.warn("[loading-character] your figure couldn't open", ce), fe
      }
      let ie = !1,
        Ae = {
          alpha: le.d.player.yaw,
          beta: le.d.player.pitch
        },
        Ne = null,
        Pe = 0;
      const me = () => !ie && Ke.isReady(),
        pe = () => Ke.dev.canvas();
      return Ke.ready.then((() => !ie && (Ke.playEmote(null), (0, re.h)(Ke, Qe, (ee => {
        ee()
      }))))).then((async ee => {
        me() && await async function(ee, Qe, je) {
          for (let le = je; le > 0; le--) {
            if (await we(), !Qe()) return !1;
            const je = ee();
            if (je.isConnected && (0, Ye.e)(je)) return !0
          }
          return !1
        }(pe, me, re.e) && (je(!0), ee && await async function(ee, Qe, je) {
          for (let le = re.e; le > 0; le--) {
            if (!Qe() || !ee().isConnected) return;
            const le = (0, ne.c)(ee()),
              Me = (0, ne.g)(le);
            if (null === Me) return;
            if ("fK" === je.wanted(Me.height)) return void je.fK();
            const ae = (0, Re.t)(),
              Ye = (0, ne.e)(le);
            if (null !== Ye) return void je.taken(Ye, Me.height, ae);
            await we()
          }
        }(pe, me, oe))
      })).catch((ee => {
        console.warn("[loading-character] your figure couldn't draw", ee)
      })), {
        resize: (ee, Qe) => {
          Ke.resize(ee, Qe)
        },
        turn: (ee, Qe) => {
          me() && (Ae = (0, ae.k)(Ae, ee, Qe), Ke.setOrbit({
            yaw: Ae.alpha,
            pitch: Ae.beta
          }))
        },
        readHitMask: () => {
          const ee = ++Pe;
          (async () => {
            for (let Qe = re.e; Qe > 0; Qe--) {
              if (await we(), !me() || ee !== Pe) return;
              const Qe = pe(),
                je = Qe.isConnected ? (0, Ye.h)(Qe) : null;
              if (null !== je) return void(Ne = je)
            }
          })()
        },
        hitMask: () => Ne,
        close: () => {
          ie = !0, Ke.close()
        }
      }
    }
    async function Pe(ee, Qe) {
      await we();
      for (let je = re.e; je > 0; je--) {
        if (await we(), !Qe() || !ee.isConnected) return null;
        const je = (0, ne.e)((0, ne.c)(ee));
        if (null !== je) return je
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);