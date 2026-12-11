export const id = 93;
export const ids = [93];
export const modules = {
  40367: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      noteJsEngine: () => Ux,
      noteJsJoin: () => Jx,
      noteWasmJoin: () => ex,
      noteWasmPick: () => kx,
      noteWebGpuLoss: () => mx,
      startWebGpuLossDebug: () => yx
    });
    var Kx = Hx(452),
      rx = Hx(25),
      vx = Hx(5262),
      Bx = Hx(5322),
      ox = Hx(113),
      fx = Hx(127),
      cx = Hx(39946),
      Tx = Hx(42),
      px = Hx(776),
      hx = Hx(971),
      Px = Hx(982),
      Zx = Hx(1009),
      jx = Hx(2888),
      Yx = Hx(468),
      Sx = Hx(992),
      dx = Hx(37370);
    const Gx = 40,
      ux = 160;

    function ax(xx, Ex) {
      return `"${(xx.length>Ex?`${xx.slice(0,Ex)}...`:xx).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Rx(xx) {
      return xx ? "yes" : "no"
    }

    function tx(xx) {
      var Ex;
      const Hx = xx.storedRenderer;
      return [`loss holds ${Rx(xx.lossHolds)}`, `stops packs ${Rx(xx.lossStopsPack)}`, `any loss ${Rx(xx.anyLoss)}`, `old intel ${Rx(xx.oldIntelDriver)}`, `few wasm memories ${Rx(xx.fewWasmMemories)}`, `default off for packs ${Rx(xx.defaultOffForPacks)}`, `default off reason ${null!==(Ex=xx.defaultOffReason)&&void 0!==Ex?Ex:"none"}`, `setting ${xx.setting?"on":"off"} (stored ${null===xx.settingStored?"unset":xx.settingStored?"on":"off"})`, `renderer url ${null===xx.urlRenderer?"none":ax(xx.urlRenderer,12)}, stored ${null===Hx||void 0===Hx?"none":ax(String(Hx),12)}`].join(", ")
    }

    function Ax(xx) {
      if (null === xx) return "no renderer settled";
      const {
        requested: Ex,
        choice: Hx,
        source: Kx,
        fallbackReason: rx
      } = xx;
      return `renderer requested ${Ex}, runs ${Hx}, from ${Kx}${null===rx?"":`, fell back: ${ax(rx,80)}`}`
    }

    function bx(xx, Ex) {
      return xx ? `stopping packs: iOS, ${null!==Ex&&void 0!==Ex?Ex:1} losses in a row within a day` : "stopping packs"
    }

    function Qx(xx) {
      var Ex, Hx, Kx;
      return `pick (wasm): backend ${null!==(Ex=xx.backend)&&void 0!==Ex?Ex:"none"}, webgpu fallback ${null!==(Hx=xx.reason)&&void 0!==Hx?Hx:"none"}, from ${null!==(Kx=xx.source)&&void 0!==Kx?Kx:"none"}, storage pull breaks ${Rx(xx.storagePullBreaks)}; packs run ${Rx("webgpu"===xx.backend)}, else ${xx.noWebGpu}`
    }

    function nx(xx, Ex, Hx) {
      return `pack ${null===xx?"(name not read)":ax(xx,Gx)} ${Ex}${null===Hx?"":`, ${Hx} variants`}`
    }
    const wx = "shaderPack:failedWebGpuOff",
      Dx = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const xx = !this.noPackSaid;
          return this.noPackSaid = !0, xx
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Fx = null,
      Xx = null,
      qx = 0;

    function gx(xx) {
      (0, jx.m)("webgpuloss", xx)
    }

    function Vx() {
      return {
        lossHolds: (0, Px.A)(),
        lossStopsPack: (0, Px.I)(),
        anyLoss: (0, Px.l)(),
        oldIntelDriver: !0 === Tx.j.getItem(px.M),
        fewWasmMemories: (0, hx.d)(),
        defaultOffForPacks: rx.d.isWebGpuDefaultOff(),
        defaultOffReason: rx.d.webGpuDefaultOffReason(),
        settingStored: Tx.j.getItem(Kx.nc),
        setting: rx.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: fx.currentUrl.getSearchParam(cx.e),
        storedRenderer: Tx.j.getItem(cx.g)
      }
    }

    function Ix(xx) {
      return function(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === xx || void 0 === xx) return "none";
        if ("object" !== typeof xx) return `unreadable (${typeof xx})`;
        const rx = xx,
          vx = "number" === typeof rx.at ? rx.at : null,
          Bx = ["browser " + (Ex ? "this one" : "another"), null === vx ? "no time" : `set ${((Hx-vx)/Yx.m).toFixed(1)} h ago`, `losses ${"number"===typeof rx.losses?rx.losses:"unset (1)"}${null!==vx&&Hx-vx<Yx.j?", the last within a day":""}`, `first page ${"hidden"===rx.firstPage||"visible"===rx.firstPage?rx.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof rx.holdStep?rx.holdStep:"unset (1)"}${Kx?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== rx.reason || void 0 !== rx.message) {
          const xx = "string" === typeof rx.reason ? ax(rx.reason, Sx.d) : "no reason";
          Bx.push(`cause ${xx} ${!0===rx.causeSent?"reported":"unreported"}`)
        }
        return Bx.join(", ")
      }(xx, function(xx) {
        try {
          return "object" === typeof xx && null !== xx && xx.browser === (0, Px.j)()
        } catch {
          return !1
        }
      }(xx), Date.now(), "ios" === (0, ox.getOperatingSystem)())
    }

    function lx() {
      const xx = (0, Px.s)().now;
      return "number" === typeof(null === xx || void 0 === xx ? void 0 : xx.losses) ? xx.losses : null
    }

    function yx() {
      const {
        atLoad: xx,
        now: Ex,
        unreported: Hx
      } = (0, Px.s)(), Kx = JSON.stringify(xx) === JSON.stringify(Ex) ? "Ap" : `now ${Ix(Ex)}`;
      gx(`load (wasm, os ${(0,ox.getOperatingSystem)()}): stored loss ${Ix(xx)}; ${Kx}; cause kept apart ${function(xx,Ex){if(null===xx||void 0===xx)return"none";const{reason:Hx,at:Kx}="object"===typeof xx?xx:{},rx="number"===typeof Kx?`
        set $ {
          ((Ex - Kx) / Yx.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Hx ? ax(Hx, Sx.d) : "no reason"
        }, $ {
          rx
        }
        `}((0,Zx.d)(),Date.now())}; unreported ${function(xx,Ex){if(null===xx||void 0===xx||"object"!==typeof xx)return"none";const Hx=xx;return Ex.map((xx=>`${xx} ${"number"===typeof Hx[xx]?Hx[xx]:0}`)).join(", ")}(Hx,Px.g)}; webgpu_loss_page ${Px.D}`), gx(`load: ${tx(Vx())}; pack expected ${(0,Bx.f)(ox.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ux(xx) {
      Fx = xx, gx(function(xx, Ex, Hx) {
        const Kx = xx.setting ? "the setting is on" : (0, dx.e)(xx.packActive, xx.defaultOffForPacks) ? "the pack forces it" : xx.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Rx(xx.useWebGpu)} (${Kx}); ${Ax(Ex)}; webgpu fallback ${null!==Hx&&void 0!==Hx?Hx:"unset"}`
      }(xx, (0, vx.c)(), (0, ox.getWebGpuFallbackReason)()))
    }

    function kx(xx) {
      Xx = xx, gx(Qx(xx))
    }
    async function Mx(xx, Ex, Kx, rx) {
      const vx = ++qx,
        Bx = await async function(xx) {
          var Ex, Kx, rx, vx, Bx;
          const [{
            shaderPackPage: ox,
            harnessShaderPackMode: fx
          }, {
            getShaderPackPolicy: cx
          }, {
            packRunsIn: Tx,
            pagePackRunsIn: px
          }] = await Promise.all([Promise.resolve().then((() => Hx(5269))), Hx.e(124).then((() => Hx(53025))), Hx.e(179).then((() => Hx(53356)))]), hx = await ox.load();
          if ("none" === hx.status) return null;
          const Px = null !== (Ex = fx()) && void 0 !== Ex ? Ex : cx(xx),
            Zx = "active" === hx.status ? px(hx.pack, Px) : Tx(hx.variants, Px);
          return {
            text: `${"active"===hx.status?nx(hx.pack.name,void 0===hx.pack.builtIn?"active":`active (built in: ${hx.pack.builtIn})`,null!==(Kx=null===(rx=hx.pack.variants)||void 0===rx?void 0:rx.length)&&void 0!==Kx?Kx:null):nx(null,`blocked (${hx.messageKey})`,null!==(vx=null===(Bx=hx.variants)||void 0===Bx?void 0:Bx.length)&&void 0!==vx?vx:null)}; game policy ${Px}, runs in it ${Zx?"yes":"no"}`,
            runs: Zx
          }
        }(xx);
      if (null === Bx) return void(Dx.noPack() && gx(`join ${vx}: no shader pack on this page (further joins without one not logged)`));
      const ox = Dx.join();
      if ("none" === ox) return;
      if ("cap" === ox) return void gx(`join ${vx}: further joins not logged`);
      const fx = function(xx) {
          switch (xx.status) {
            case "ok":
              return void 0 === xx.couldntRun ? "joined" : `joined without the pack: ${xx.couldntRun}`;
            case "SK":
              return "SK";
            case "failed":
              return `failed: ${xx.messageKey}`
          }
        }(Ex),
        cx = ("ok" === Ex.status ? Ex.couldntRun : "failed" === Ex.status ? Ex.messageKey : void 0) === wx ? `; cause: ${rx()}` : "";
      "outcome" !== ox ? (gx(`join ${vx}: ${Bx.text}`), Bx.runs && (gx(`join ${vx}: needs WebGPU; ${Kx()}`), gx(`join ${vx}: ${tx(Vx())}`)), gx(`join ${vx}: ${fx}${cx}`)) : gx(`join ${vx}: ${fx}${cx}`)
    }

    function Jx(xx, Ex, Hx) {
      var Kx;
      const rx = null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.isRunning()) && void 0 !== Kx && Kx;
      return Mx(xx, Hx, (() => `Lite runtime ${null===Ex?"no":"yes, running "+(rx?"yes":"no")}; ${Ax((0,vx.c)())}`), (() => function(xx, Ex, Hx, Kx) {
        if (null === xx) return "engine choice not seen";
        if (!xx.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Ex.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, dx.e)(xx.packActive, xx.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Ex.lossStopsPack) return (Ex.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${bx(Hx,Kx)}`
      }(Fx, Vx(), "ios" === (0, ox.getOperatingSystem)(), lx())))
    }

    function ex(xx, Ex, Hx) {
      return Mx(xx, null !== Ex ? {
        status: "failed",
        messageKey: Ex
      } : {
        status: "ok",
        couldntRun: null !== Hx && void 0 !== Hx ? Hx : void 0
      }, (() => null === Xx ? "pick not seen" : Qx(Xx)), (() => function(xx, Ex, Hx, Kx) {
        var rx, vx, Bx, ox;
        return null === xx ? "pick not seen" : "off_after_loss" === xx.reason ? `off after a loss, ${"pack"===xx.source?bx(Hx,Kx):`from ${null!==(ox=xx.source)&&void 0!==ox?ox:"none"}`}` : "not_requested" === xx.reason ? `not requested, from ${null!==(Bx=xx.source)&&void 0!==Bx?Bx:"none"} (setting ${Ex.setting?"on":"off"})` : `${null!==(rx=xx.reason)&&void 0!==rx?rx:"none"}, from ${null!==(vx=xx.source)&&void 0!==vx?vx:"none"}`
      }(Xx, Vx(), "ios" === (0, ox.getOperatingSystem)(), lx())))
    }

    function mx(xx, Ex, Hx) {
      const Kx = Dx.loss();
      if ("none" === Kx) return;
      if ("cap" === Kx) return void gx("further losses not logged");
      const rx = Vx();
      gx(function(xx, Ex, Hx, Kx) {
        return `loss (${xx}): ${Ex}${null===Hx?"":` ${ax(Hx,ux)}`}; ${Kx}`
      }(xx, Ex, Hx, `stored ${Ix((0,Px.s)().now)}; holds ${rx.lossHolds?"yes":"no"}, stops packs ${rx.lossStopsPack?"yes":"no"}`))
    }
  },
  37370: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return xx && !Ex
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  39946: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      g: () => rx
    });
    const Kx = "renderer",
      rx = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);