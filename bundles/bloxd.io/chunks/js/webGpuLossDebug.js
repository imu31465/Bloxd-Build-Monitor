export const id = 82;
export const ids = [82];
export const modules = {
  38879: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      noteJsEngine: () => Rx,
      noteJsJoin: () => Lx,
      noteWasmJoin: () => Vx,
      noteWasmPick: () => Ux,
      noteWebGpuLoss: () => wx,
      startWebGpuLossDebug: () => Ex
    });
    var rx = Ox(390),
      Kx = Ox(17),
      hx = Ox(4125),
      cx = Ox(5005),
      Jx = Ox(769),
      tx = Ox(99),
      Sx = Ox(107),
      Dx = Ox(4128),
      ox = Ox(29),
      ix = Ox(120),
      Xx = Ox(369),
      Ix = Ox(381),
      jx = Ox(748),
      Nx = Ox(4160),
      Ax = Ox(409),
      fx = Ox(401),
      Tx = Ox(35883);
    const ax = 40,
      Px = 160;

    function zx(xx, Hx) {
      return `"${(xx.length>Hx?`${xx.slice(0,Hx)}...`:xx).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Wx(xx) {
      return xx ? "yes" : "no"
    }

    function Yx(xx) {
      var Hx;
      const Ox = xx.storedRenderer;
      return [`loss holds ${Wx(xx.lossHolds)}`, `stops packs ${Wx(xx.lossStopsPack)}`, `any loss ${Wx(xx.anyLoss)}`, `old intel ${Wx(xx.oldIntelDriver)}`, `few wasm memories ${Wx(xx.fewWasmMemories)}`, `default off for packs ${Wx(xx.defaultOffForPacks)}`, `default off reason ${null!==(Hx=xx.defaultOffReason)&&void 0!==Hx?Hx:"none"}`, `setting ${xx.setting?"on":"off"} (stored ${null===xx.settingStored?"unset":xx.settingStored?"on":"off"})`, `renderer url ${null===xx.urlRenderer?"none":zx(xx.urlRenderer,12)}, stored ${null===Ox||void 0===Ox?"none":zx(String(Ox),12)}`].join(", ")
    }

    function Fx(xx) {
      if (null === xx) return "no renderer settled";
      const {
        requested: Hx,
        choice: Ox,
        source: rx,
        fallbackReason: Kx
      } = xx;
      return `renderer requested ${Hx}, runs ${Ox}, from ${rx}${null===Kx?"":`, fell back: ${zx(Kx,80)}`}`
    }

    function ux(xx, Hx) {
      return xx ? `stopping packs: iOS, ${null!==Hx&&void 0!==Hx?Hx:1} losses in a row within a day` : "stopping packs"
    }

    function dx(xx) {
      var Hx, Ox, rx;
      return `pick (wasm): backend ${null!==(Hx=xx.backend)&&void 0!==Hx?Hx:"none"}, webgpu fallback ${null!==(Ox=xx.reason)&&void 0!==Ox?Ox:"none"}, from ${null!==(rx=xx.source)&&void 0!==rx?rx:"none"}, storage pull breaks ${Wx(xx.storagePullBreaks)}; packs run ${Wx("webgpu"===xx.backend)}, else ${xx.noWebGpu}`
    }

    function Gx(xx, Hx, Ox) {
      return `pack ${null===xx?"(name not read)":zx(xx,ax)} ${Hx}${null===Ox?"":`, ${Ox} variants`}`
    }
    const bx = "shaderPack:failedWebGpuOff",
      Mx = new class {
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
    let Qx = null,
      mx = null,
      sx = 0;

    function nx(xx) {
      (0, Nx.j)("webgpuloss", xx)
    }

    function lx() {
      return {
        lossHolds: (0, Ix.I)(),
        lossStopsPack: (0, Ix.O)(),
        anyLoss: (0, Ix.m)(),
        oldIntelDriver: !0 === ox.g.getItem(ix.E),
        fewWasmMemories: (0, Xx.i)(),
        defaultOffForPacks: Kx.b.isWebGpuDefaultOff(),
        defaultOffReason: Kx.b.webGpuDefaultOffReason(),
        settingStored: ox.g.getItem(rx.bc),
        setting: Kx.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Sx.currentUrl.getSearchParam(Dx.e),
        storedRenderer: ox.g.getItem(Dx.h)
      }
    }

    function ex(xx) {
      return function(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === xx || void 0 === xx) return "none";
        if ("object" !== typeof xx) return `unreadable (${typeof xx})`;
        const Kx = xx,
          hx = "number" === typeof Kx.at ? Kx.at : null,
          cx = ["browser " + (Hx ? "this one" : "another"), null === hx ? "no time" : `set ${((Ox-hx)/Ax.j).toFixed(1)} h ago`, `losses ${"number"===typeof Kx.losses?Kx.losses:"unset (1)"}${null!==hx&&Ox-hx<Ax.i?", the last within a day":""}`, `first page ${"hidden"===Kx.firstPage||"visible"===Kx.firstPage?Kx.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Kx.holdStep?Kx.holdStep:"unset (1)"}${rx?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Kx.reason || void 0 !== Kx.message) {
          const xx = "string" === typeof Kx.reason ? zx(Kx.reason, fx.e) : "no reason";
          cx.push(`cause ${xx} ${!0===Kx.causeSent?"reported":"unreported"}`)
        }
        return cx.join(", ")
      }(xx, function(xx) {
        try {
          return "object" === typeof xx && null !== xx && xx.browser === (0, Ix.k)()
        } catch {
          return !1
        }
      }(xx), Date.now(), "ios" === (0, tx.getOperatingSystem)())
    }

    function px() {
      const xx = (0, Ix.x)().now;
      return "number" === typeof(null === xx || void 0 === xx ? void 0 : xx.losses) ? xx.losses : null
    }

    function Ex() {
      const {
        atLoad: xx,
        now: Hx,
        unreported: Ox
      } = (0, Ix.x)(), rx = JSON.stringify(xx) === JSON.stringify(Hx) ? "Wo" : `now ${ex(Hx)}`;
      nx(`load (${Jx.G?"wasm":"js"}, os ${(0,tx.getOperatingSystem)()}): stored loss ${ex(xx)}; ${rx}; cause kept apart ${function(xx,Hx){if(null===xx||void 0===xx)return"none";const{reason:Ox,at:rx}="object"===typeof xx?xx:{},Kx="number"===typeof rx?`
        set $ {
          ((Hx - rx) / Ax.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Ox ? zx(Ox, fx.e) : "no reason"
        }, $ {
          Kx
        }
        `}((0,jx.e)(),Date.now())}; unreported ${function(xx,Hx){if(null===xx||void 0===xx||"object"!==typeof xx)return"none";const Ox=xx;return Hx.map((xx=>`${xx} ${"number"===typeof Ox[xx]?Ox[xx]:0}`)).join(", ")}(Ox,Ix.h)}; webgpu_loss_page ${Ix.J}`), nx(`load: ${Yx(lx())}; pack expected ${(0,cx.c)(tx.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Rx(xx) {
      Qx = xx, nx(function(xx, Hx, Ox) {
        const rx = xx.setting ? "the setting is on" : (0, Tx.c)(xx.packActive, xx.defaultOffForPacks) ? "the pack forces it" : xx.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Wx(xx.useWebGpu)} (${rx}); ${Fx(Hx)}; webgpu fallback ${null!==Ox&&void 0!==Ox?Ox:"unset"}`
      }(xx, (0, hx.j)(), (0, tx.getWebGpuFallbackReason)()))
    }

    function Ux(xx) {
      mx = xx, nx(dx(xx))
    }
    async function qx(xx, Hx, rx, Kx) {
      const hx = ++sx,
        cx = await async function(xx) {
          var Hx, rx;
          const [{
            shaderPackPage: Kx,
            harnessShaderPackMode: hx
          }, {
            getShaderPackPolicy: cx
          }, {
            packRunsIn: Jx
          }] = await Promise.all([Ox.e(133).then((() => Ox(41609))), Ox.e(109).then((() => Ox(52973))), Ox.e(158).then((() => Ox(54628)))]), tx = await Kx.load();
          if ("none" === tx.status) return null;
          const Sx = null !== (Hx = hx()) && void 0 !== Hx ? Hx : cx(xx),
            Dx = "active" === tx.status ? tx.pack.variants : tx.variants,
            ox = Jx(Dx, Sx);
          return {
            text: `${"active"===tx.status?Gx(tx.pack.name,"active",Dx.length):Gx(null,`blocked (${tx.messageKey})`,null!==(rx=null===Dx||void 0===Dx?void 0:Dx.length)&&void 0!==rx?rx:null)}; game policy ${Sx}, runs in it ${ox?"yes":"no"}`,
            runs: ox
          }
        }(xx);
      if (null === cx) return void(Mx.noPack() && nx(`join ${hx}: no shader pack on this page (further joins without one not logged)`));
      const Jx = Mx.join();
      if ("none" === Jx) return;
      if ("cap" === Jx) return void nx(`join ${hx}: further joins not logged`);
      const tx = function(xx) {
          switch (xx.status) {
            case "ok":
              return void 0 === xx.couldntRun ? "joined" : `joined without the pack: ${xx.couldntRun}`;
            case "rH":
              return "rH";
            case "failed":
              return `failed: ${xx.messageKey}`
          }
        }(Hx),
        Sx = ("ok" === Hx.status ? Hx.couldntRun : "failed" === Hx.status ? Hx.messageKey : void 0) === bx ? `; cause: ${Kx()}` : "";
      "outcome" !== Jx ? (nx(`join ${hx}: ${cx.text}`), cx.runs && (nx(`join ${hx}: needs WebGPU; ${rx()}`), nx(`join ${hx}: ${Yx(lx())}`)), nx(`join ${hx}: ${tx}${Sx}`)) : nx(`join ${hx}: ${tx}${Sx}`)
    }

    function Lx(xx, Hx, Ox) {
      var rx;
      const Kx = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.isRunning()) && void 0 !== rx && rx;
      return qx(xx, Ox, (() => `Lite runtime ${null===Hx?"no":"yes, running "+(Kx?"yes":"no")}; ${Fx((0,hx.j)())}`), (() => function(xx, Hx, Ox, rx) {
        if (null === xx) return "engine choice not seen";
        if (!xx.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Hx.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Tx.c)(xx.packActive, xx.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Hx.lossStopsPack) return (Hx.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ux(Ox,rx)}`
      }(Qx, lx(), "ios" === (0, tx.getOperatingSystem)(), px())))
    }

    function Vx(xx, Hx, Ox) {
      return qx(xx, null !== Hx ? {
        status: "failed",
        messageKey: Hx
      } : {
        status: "ok",
        couldntRun: null !== Ox && void 0 !== Ox ? Ox : void 0
      }, (() => null === mx ? "pick not seen" : dx(mx)), (() => function(xx, Hx, Ox, rx) {
        var Kx, hx, cx, Jx;
        return null === xx ? "pick not seen" : "off_after_loss" === xx.reason ? `off after a loss, ${"pack"===xx.source?ux(Ox,rx):`from ${null!==(Jx=xx.source)&&void 0!==Jx?Jx:"none"}`}` : "not_requested" === xx.reason ? `not requested, from ${null!==(cx=xx.source)&&void 0!==cx?cx:"none"} (setting ${Hx.setting?"on":"off"})` : `${null!==(Kx=xx.reason)&&void 0!==Kx?Kx:"none"}, from ${null!==(hx=xx.source)&&void 0!==hx?hx:"none"}`
      }(mx, lx(), "ios" === (0, tx.getOperatingSystem)(), px())))
    }

    function wx(xx, Hx, Ox) {
      const rx = Mx.loss();
      if ("none" === rx) return;
      if ("cap" === rx) return void nx("further losses not logged");
      const Kx = lx();
      nx(function(xx, Hx, Ox, rx) {
        return `loss (${xx}): ${Hx}${null===Ox?"":` ${zx(Ox,Px)}`}; ${rx}`
      }(xx, Hx, Ox, `stored ${ex((0,Ix.x)().now)}; holds ${Kx.lossHolds?"yes":"no"}, stops packs ${Kx.lossStopsPack?"yes":"no"}`))
    }
  },
  35883: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return xx && !Hx
    }
    Ox.d(Hx, {
      c: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);