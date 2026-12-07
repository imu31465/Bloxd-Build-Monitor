export const id = 89;
export const ids = [89];
export const modules = {
  39868: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      noteJsEngine: () => Ox,
      noteJsJoin: () => Gx,
      noteWasmJoin: () => Sx,
      noteWasmPick: () => Vx,
      noteWebGpuLoss: () => ux,
      startWebGpuLossDebug: () => tx
    });
    var Zx = gx(475),
      Px = gx(24),
      Ux = gx(4862),
      bx = gx(4899),
      Fx = gx(1046),
      fx = gx(110),
      zx = gx(127),
      kx = gx(4866),
      sx = gx(47),
      ax = gx(808),
      wx = gx(1012),
      Nx = gx(1018),
      lx = gx(1036),
      Ix = gx(4468),
      cx = gx(488),
      vx = gx(1031),
      dx = gx(36844);
    const Yx = 40,
      qx = 160;

    function hx(xx, px) {
      return `"${(xx.length>px?`${xx.slice(0,px)}...`:xx).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function nx(xx) {
      return xx ? "yes" : "no"
    }

    function ox(xx) {
      var px;
      const gx = xx.storedRenderer;
      return [`loss holds ${nx(xx.lossHolds)}`, `stops packs ${nx(xx.lossStopsPack)}`, `any loss ${nx(xx.anyLoss)}`, `old intel ${nx(xx.oldIntelDriver)}`, `few wasm memories ${nx(xx.fewWasmMemories)}`, `default off for packs ${nx(xx.defaultOffForPacks)}`, `default off reason ${null!==(px=xx.defaultOffReason)&&void 0!==px?px:"none"}`, `setting ${xx.setting?"on":"off"} (stored ${null===xx.settingStored?"unset":xx.settingStored?"on":"off"})`, `renderer url ${null===xx.urlRenderer?"none":hx(xx.urlRenderer,12)}, stored ${null===gx||void 0===gx?"none":hx(String(gx),12)}`].join(", ")
    }

    function Lx(xx) {
      if (null === xx) return "no renderer settled";
      const {
        requested: px,
        choice: gx,
        source: Zx,
        fallbackReason: Px
      } = xx;
      return `renderer requested ${px}, runs ${gx}, from ${Zx}${null===Px?"":`, fell back: ${hx(Px,80)}`}`
    }

    function Tx(xx, px) {
      return xx ? `stopping packs: iOS, ${null!==px&&void 0!==px?px:1} losses in a row within a day` : "stopping packs"
    }

    function Cx(xx) {
      var px, gx, Zx;
      return `pick (wasm): backend ${null!==(px=xx.backend)&&void 0!==px?px:"none"}, webgpu fallback ${null!==(gx=xx.reason)&&void 0!==gx?gx:"none"}, from ${null!==(Zx=xx.source)&&void 0!==Zx?Zx:"none"}, storage pull breaks ${nx(xx.storagePullBreaks)}; packs run ${nx("webgpu"===xx.backend)}, else ${xx.noWebGpu}`
    }

    function Hx(xx, px, gx) {
      return `pack ${null===xx?"(name not read)":hx(xx,Yx)} ${px}${null===gx?"":`, ${gx} variants`}`
    }
    const Bx = "shaderPack:failedWebGpuOff",
      ex = new class {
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
    let Xx = null,
      yx = null,
      Dx = 0;

    function Jx(xx) {
      (0, Ix.i)("webgpuloss", xx)
    }

    function Qx() {
      return {
        lossHolds: (0, Nx.x)(),
        lossStopsPack: (0, Nx.E)(),
        anyLoss: (0, Nx.i)(),
        oldIntelDriver: !0 === sx.e.getItem(ax.Q),
        fewWasmMemories: (0, wx.e)(),
        defaultOffForPacks: Px.e.isWebGpuDefaultOff(),
        defaultOffReason: Px.e.webGpuDefaultOffReason(),
        settingStored: sx.e.getItem(Zx.ic),
        setting: Px.e.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: zx.currentUrl.getSearchParam(kx.c),
        storedRenderer: sx.e.getItem(kx.g)
      }
    }

    function Kx(xx) {
      return function(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === xx || void 0 === xx) return "none";
        if ("object" !== typeof xx) return `unreadable (${typeof xx})`;
        const Px = xx,
          Ux = "number" === typeof Px.at ? Px.at : null,
          bx = ["browser " + (px ? "this one" : "another"), null === Ux ? "no time" : `set ${((gx-Ux)/cx.j).toFixed(1)} h ago`, `losses ${"number"===typeof Px.losses?Px.losses:"unset (1)"}${null!==Ux&&gx-Ux<cx.h?", the last within a day":""}`, `first page ${"hidden"===Px.firstPage||"visible"===Px.firstPage?Px.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Px.holdStep?Px.holdStep:"unset (1)"}${Zx?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Px.reason || void 0 !== Px.message) {
          const xx = "string" === typeof Px.reason ? hx(Px.reason, vx.c) : "no reason";
          bx.push(`cause ${xx} ${!0===Px.causeSent?"reported":"unreported"}`)
        }
        return bx.join(", ")
      }(xx, function(xx) {
        try {
          return "object" === typeof xx && null !== xx && xx.browser === (0, Nx.h)()
        } catch {
          return !1
        }
      }(xx), Date.now(), "ios" === (0, fx.getOperatingSystem)())
    }

    function Wx() {
      const xx = (0, Nx.q)().now;
      return "number" === typeof(null === xx || void 0 === xx ? void 0 : xx.losses) ? xx.losses : null
    }

    function tx() {
      const {
        atLoad: xx,
        now: px,
        unreported: gx
      } = (0, Nx.q)(), Zx = JSON.stringify(xx) === JSON.stringify(px) ? "gs" : `now ${Kx(px)}`;
      Jx(`load (${Fx.E?"wasm":"js"}, os ${(0,fx.getOperatingSystem)()}): stored loss ${Kx(xx)}; ${Zx}; cause kept apart ${function(xx,px){if(null===xx||void 0===xx)return"none";const{reason:gx,at:Zx}="object"===typeof xx?xx:{},Px="number"===typeof Zx?`
        set $ {
          ((px - Zx) / cx.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof gx ? hx(gx, vx.c) : "no reason"
        }, $ {
          Px
        }
        `}((0,lx.i)(),Date.now())}; unreported ${function(xx,px){if(null===xx||void 0===xx||"object"!==typeof xx)return"none";const gx=xx;return px.map((xx=>`${xx} ${"number"===typeof gx[xx]?gx[xx]:0}`)).join(", ")}(gx,Nx.e)}; webgpu_loss_page ${Nx.y}`), Jx(`load: ${ox(Qx())}; pack expected ${(0,bx.f)(fx.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ox(xx) {
      Xx = xx, Jx(function(xx, px, gx) {
        const Zx = xx.setting ? "the setting is on" : (0, dx.c)(xx.packActive, xx.defaultOffForPacks) ? "the pack forces it" : xx.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${nx(xx.useWebGpu)} (${Zx}); ${Lx(px)}; webgpu fallback ${null!==gx&&void 0!==gx?gx:"unset"}`
      }(xx, (0, Ux.k)(), (0, fx.getWebGpuFallbackReason)()))
    }

    function Vx(xx) {
      yx = xx, Jx(Cx(xx))
    }
    async function Mx(xx, px, Zx, Px) {
      const Ux = ++Dx,
        bx = await async function(xx) {
          var px, Zx;
          const [{
            shaderPackPage: Px,
            harnessShaderPackMode: Ux
          }, {
            getShaderPackPolicy: bx
          }, {
            packRunsIn: Fx
          }] = await Promise.all([Promise.resolve().then((() => gx(4873))), gx.e(121).then((() => gx(54524))), gx.e(166).then((() => gx(56523)))]), fx = await Px.load();
          if ("none" === fx.status) return null;
          const zx = null !== (px = Ux()) && void 0 !== px ? px : bx(xx),
            kx = "active" === fx.status ? fx.pack.variants : fx.variants,
            sx = Fx(kx, zx);
          return {
            text: `${"active"===fx.status?Hx(fx.pack.name,"active",kx.length):Hx(null,`blocked (${fx.messageKey})`,null!==(Zx=null===kx||void 0===kx?void 0:kx.length)&&void 0!==Zx?Zx:null)}; game policy ${zx}, runs in it ${sx?"yes":"no"}`,
            runs: sx
          }
        }(xx);
      if (null === bx) return void(ex.noPack() && Jx(`join ${Ux}: no shader pack on this page (further joins without one not logged)`));
      const Fx = ex.join();
      if ("none" === Fx) return;
      if ("cap" === Fx) return void Jx(`join ${Ux}: further joins not logged`);
      const fx = function(xx) {
          switch (xx.status) {
            case "ok":
              return void 0 === xx.couldntRun ? "joined" : `joined without the pack: ${xx.couldntRun}`;
            case "Fx":
              return "Fx";
            case "failed":
              return `failed: ${xx.messageKey}`
          }
        }(px),
        zx = ("ok" === px.status ? px.couldntRun : "failed" === px.status ? px.messageKey : void 0) === Bx ? `; cause: ${Px()}` : "";
      "outcome" !== Fx ? (Jx(`join ${Ux}: ${bx.text}`), bx.runs && (Jx(`join ${Ux}: needs WebGPU; ${Zx()}`), Jx(`join ${Ux}: ${ox(Qx())}`)), Jx(`join ${Ux}: ${fx}${zx}`)) : Jx(`join ${Ux}: ${fx}${zx}`)
    }

    function Gx(xx, px, gx) {
      var Zx;
      const Px = null !== (Zx = null === px || void 0 === px ? void 0 : px.isRunning()) && void 0 !== Zx && Zx;
      return Mx(xx, gx, (() => `Lite runtime ${null===px?"no":"yes, running "+(Px?"yes":"no")}; ${Lx((0,Ux.k)())}`), (() => function(xx, px, gx, Zx) {
        if (null === xx) return "engine choice not seen";
        if (!xx.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (px.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, dx.c)(xx.packActive, xx.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!px.lossStopsPack) return (px.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Tx(gx,Zx)}`
      }(Xx, Qx(), "ios" === (0, fx.getOperatingSystem)(), Wx())))
    }

    function Sx(xx, px, gx) {
      return Mx(xx, null !== px ? {
        status: "failed",
        messageKey: px
      } : {
        status: "ok",
        couldntRun: null !== gx && void 0 !== gx ? gx : void 0
      }, (() => null === yx ? "pick not seen" : Cx(yx)), (() => function(xx, px, gx, Zx) {
        var Px, Ux, bx, Fx;
        return null === xx ? "pick not seen" : "off_after_loss" === xx.reason ? `off after a loss, ${"pack"===xx.source?Tx(gx,Zx):`from ${null!==(Fx=xx.source)&&void 0!==Fx?Fx:"none"}`}` : "not_requested" === xx.reason ? `not requested, from ${null!==(bx=xx.source)&&void 0!==bx?bx:"none"} (setting ${px.setting?"on":"off"})` : `${null!==(Px=xx.reason)&&void 0!==Px?Px:"none"}, from ${null!==(Ux=xx.source)&&void 0!==Ux?Ux:"none"}`
      }(yx, Qx(), "ios" === (0, fx.getOperatingSystem)(), Wx())))
    }

    function ux(xx, px, gx) {
      const Zx = ex.loss();
      if ("none" === Zx) return;
      if ("cap" === Zx) return void Jx("further losses not logged");
      const Px = Qx();
      Jx(function(xx, px, gx, Zx) {
        return `loss (${xx}): ${px}${null===gx?"":` ${hx(gx,qx)}`}; ${Zx}`
      }(xx, px, gx, `stored ${Kx((0,Nx.q)().now)}; holds ${Px.lossHolds?"yes":"no"}, stops packs ${Px.lossStopsPack?"yes":"no"}`))
    }
  },
  36844: (xx, px, gx) => {
    function Zx(xx, px) {
      return xx && !px
    }
    gx.d(px, {
      c: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);