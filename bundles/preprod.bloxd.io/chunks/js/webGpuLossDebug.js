export const id = 93;
export const ids = [93];
export const modules = {
  41154: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      noteJsEngine: () => wp,
      noteJsJoin: () => Yp,
      noteWasmJoin: () => xp,
      noteWasmPick: () => Pp,
      noteWebGpuLoss: () => Qp,
      startWebGpuLossDebug: () => Gp
    });
    var Zp = gp(432),
      Tp = gp(18),
      zp = gp(5565),
      Op = gp(5614),
      Dp = gp(106),
      ap = gp(120),
      Bp = gp(40790),
      Ip = gp(33),
      lp = gp(834),
      bp = gp(1050),
      jp = gp(1064),
      qp = gp(1092),
      Cp = gp(1735),
      ip = gp(441),
      Up = gp(1077),
      rp = gp(38036);
    const dp = 40,
      Vp = 160;

    function vp(pp, op) {
      return `"${(pp.length>op?`${pp.slice(0,op)}...`:pp).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Sp(pp) {
      return pp ? "yes" : "no"
    }

    function Rp(pp) {
      var op;
      const gp = pp.storedRenderer;
      return [`loss holds ${Sp(pp.lossHolds)}`, `stops packs ${Sp(pp.lossStopsPack)}`, `any loss ${Sp(pp.anyLoss)}`, `old intel ${Sp(pp.oldIntelDriver)}`, `few wasm memories ${Sp(pp.fewWasmMemories)}`, `default off for packs ${Sp(pp.defaultOffForPacks)}`, `default off reason ${null!==(op=pp.defaultOffReason)&&void 0!==op?op:"none"}`, `setting ${pp.setting?"on":"off"} (stored ${null===pp.settingStored?"unset":pp.settingStored?"on":"off"})`, `renderer url ${null===pp.urlRenderer?"none":vp(pp.urlRenderer,12)}, stored ${null===gp||void 0===gp?"none":vp(String(gp),12)}`].join(", ")
    }

    function Fp(pp) {
      if (null === pp) return "no renderer settled";
      const {
        requested: op,
        choice: gp,
        source: Zp,
        fallbackReason: Tp
      } = pp;
      return `renderer requested ${op}, runs ${gp}, from ${Zp}${null===Tp?"":`, fell back: ${vp(Tp,80)}`}`
    }

    function Ap(pp, op) {
      return pp ? `stopping packs: iOS, ${null!==op&&void 0!==op?op:1} losses in a row within a day` : "stopping packs"
    }

    function yp(pp) {
      var op, gp, Zp;
      return `pick (wasm): backend ${null!==(op=pp.backend)&&void 0!==op?op:"none"}, webgpu fallback ${null!==(gp=pp.reason)&&void 0!==gp?gp:"none"}, from ${null!==(Zp=pp.source)&&void 0!==Zp?Zp:"none"}, storage pull breaks ${Sp(pp.storagePullBreaks)}; packs run ${Sp("webgpu"===pp.backend)}, else ${pp.noWebGpu}`
    }

    function sp(pp, op, gp) {
      return `pack ${null===pp?"(name not read)":vp(pp,dp)} ${op}${null===gp?"":`, ${gp} variants`}`
    }
    const Jp = "shaderPack:failedWebGpuOff",
      Lp = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const pp = !this.noPackSaid;
          return this.noPackSaid = !0, pp
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let kp = null,
      Mp = null,
      np = 0;

    function Xp(pp) {
      (0, Cp.l)("webgpuloss", pp)
    }

    function mp() {
      return {
        lossHolds: (0, jp.J)(),
        lossStopsPack: (0, jp.S)(),
        anyLoss: (0, jp.m)(),
        oldIntelDriver: !0 === Ip.j.getItem(lp.L),
        fewWasmMemories: (0, bp.e)(),
        defaultOffForPacks: Tp.b.isWebGpuDefaultOff(),
        defaultOffReason: Tp.b.webGpuDefaultOffReason(),
        settingStored: Ip.j.getItem(Zp.mc),
        setting: Tp.b.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: ap.currentUrl.getSearchParam(Bp.c),
        storedRenderer: Ip.j.getItem(Bp.f)
      }
    }

    function Wp(pp) {
      return function(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === pp || void 0 === pp) return "none";
        if ("object" !== typeof pp) return `unreadable (${typeof pp})`;
        const Tp = pp,
          zp = "number" === typeof Tp.at ? Tp.at : null,
          Op = ["browser " + (op ? "this one" : "another"), null === zp ? "no time" : `set ${((gp-zp)/ip.p).toFixed(1)} h ago`, `losses ${"number"===typeof Tp.losses?Tp.losses:"unset (1)"}${null!==zp&&gp-zp<ip.l?", the last within a day":""}`, `first page ${"hidden"===Tp.firstPage||"visible"===Tp.firstPage?Tp.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Tp.holdStep?Tp.holdStep:"unset (1)"}${Zp?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Tp.reason || void 0 !== Tp.message) {
          const pp = "string" === typeof Tp.reason ? vp(Tp.reason, Up.d) : "no reason";
          Op.push(`cause ${pp} ${!0===Tp.causeSent?"reported":"unreported"}`)
        }
        return Op.join(", ")
      }(pp, function(pp) {
        try {
          return "object" === typeof pp && null !== pp && pp.browser === (0, jp.i)()
        } catch {
          return !1
        }
      }(pp), Date.now(), "ios" === (0, Dp.getOperatingSystem)())
    }

    function cp() {
      const pp = (0, jp.v)().now;
      return "number" === typeof(null === pp || void 0 === pp ? void 0 : pp.losses) ? pp.losses : null
    }

    function Gp() {
      const {
        atLoad: pp,
        now: op,
        unreported: gp
      } = (0, jp.v)(), Zp = JSON.stringify(pp) === JSON.stringify(op) ? "Ol" : `now ${Wp(op)}`;
      Xp(`load (wasm, os ${(0,Dp.getOperatingSystem)()}): stored loss ${Wp(pp)}; ${Zp}; cause kept apart ${function(pp,op){if(null===pp||void 0===pp)return"none";const{reason:gp,at:Zp}="object"===typeof pp?pp:{},Tp="number"===typeof Zp?`
        set $ {
          ((op - Zp) / ip.p).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof gp ? vp(gp, Up.d) : "no reason"
        }, $ {
          Tp
        }
        `}((0,qp.g)(),Date.now())}; unreported ${function(pp,op){if(null===pp||void 0===pp||"object"!==typeof pp)return"none";const gp=pp;return op.map((pp=>`${pp} ${"number"===typeof gp[pp]?gp[pp]:0}`)).join(", ")}(gp,jp.f)}; webgpu_loss_page ${jp.K}`), Xp(`load: ${Rp(mp())}; pack expected ${(0,Op.d)(Dp.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function wp(pp) {
      kp = pp, Xp(function(pp, op, gp) {
        const Zp = pp.setting ? "the setting is on" : (0, rp.e)(pp.packActive, pp.defaultOffForPacks) ? "the pack forces it" : pp.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Sp(pp.useWebGpu)} (${Zp}); ${Fp(op)}; webgpu fallback ${null!==gp&&void 0!==gp?gp:"unset"}`
      }(pp, (0, zp.b)(), (0, Dp.getWebGpuFallbackReason)()))
    }

    function Pp(pp) {
      Mp = pp, Xp(yp(pp))
    }
    async function Hp(pp, op, Zp, Tp) {
      const zp = ++np,
        Op = await async function(pp) {
          var op, Zp, Tp, zp, Op;
          const [{
            shaderPackPage: Dp,
            harnessShaderPackMode: ap
          }, {
            getShaderPackPolicy: Bp
          }, {
            packRunsIn: Ip,
            pagePackRunsIn: lp
          }] = await Promise.all([Promise.resolve().then((() => gp(5574))), gp.e(124).then((() => gp(54233))), gp.e(180).then((() => gp(54557)))]), bp = await Dp.load();
          if ("none" === bp.status) return null;
          const jp = null !== (op = ap()) && void 0 !== op ? op : Bp(pp),
            qp = "active" === bp.status ? lp(bp.pack, jp) : Ip(bp.variants, jp);
          return {
            text: `${"active"===bp.status?sp(bp.pack.name,void 0===bp.pack.builtIn?"active":`active (built in: ${bp.pack.builtIn})`,null!==(Zp=null===(Tp=bp.pack.variants)||void 0===Tp?void 0:Tp.length)&&void 0!==Zp?Zp:null):sp(null,`blocked (${bp.messageKey})`,null!==(zp=null===(Op=bp.variants)||void 0===Op?void 0:Op.length)&&void 0!==zp?zp:null)}; game policy ${jp}, runs in it ${qp?"yes":"no"}`,
            runs: qp
          }
        }(pp);
      if (null === Op) return void(Lp.noPack() && Xp(`join ${zp}: no shader pack on this page (further joins without one not logged)`));
      const Dp = Lp.join();
      if ("none" === Dp) return;
      if ("cap" === Dp) return void Xp(`join ${zp}: further joins not logged`);
      const ap = function(pp) {
          switch (pp.status) {
            case "ok":
              return void 0 === pp.couldntRun ? "joined" : `joined without the pack: ${pp.couldntRun}`;
            case "Qo":
              return "Qo";
            case "failed":
              return `failed: ${pp.messageKey}`
          }
        }(op),
        Bp = ("ok" === op.status ? op.couldntRun : "failed" === op.status ? op.messageKey : void 0) === Jp ? `; cause: ${Tp()}` : "";
      "outcome" !== Dp ? (Xp(`join ${zp}: ${Op.text}`), Op.runs && (Xp(`join ${zp}: needs WebGPU; ${Zp()}`), Xp(`join ${zp}: ${Rp(mp())}`)), Xp(`join ${zp}: ${ap}${Bp}`)) : Xp(`join ${zp}: ${ap}${Bp}`)
    }

    function Yp(pp, op, gp) {
      var Zp;
      const Tp = null !== (Zp = null === op || void 0 === op ? void 0 : op.isRunning()) && void 0 !== Zp && Zp;
      return Hp(pp, gp, (() => `Lite runtime ${null===op?"no":"yes, running "+(Tp?"yes":"no")}; ${Fp((0,zp.b)())}`), (() => function(pp, op, gp, Zp) {
        if (null === pp) return "engine choice not seen";
        if (!pp.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (op.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, rp.e)(pp.packActive, pp.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!op.lossStopsPack) return (op.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Ap(gp,Zp)}`
      }(kp, mp(), "ios" === (0, Dp.getOperatingSystem)(), cp())))
    }

    function xp(pp, op, gp) {
      return Hp(pp, null !== op ? {
        status: "failed",
        messageKey: op
      } : {
        status: "ok",
        couldntRun: null !== gp && void 0 !== gp ? gp : void 0
      }, (() => null === Mp ? "pick not seen" : yp(Mp)), (() => function(pp, op, gp, Zp) {
        var Tp, zp, Op, Dp;
        return null === pp ? "pick not seen" : "off_after_loss" === pp.reason ? `off after a loss, ${"pack"===pp.source?Ap(gp,Zp):`from ${null!==(Dp=pp.source)&&void 0!==Dp?Dp:"none"}`}` : "not_requested" === pp.reason ? `not requested, from ${null!==(Op=pp.source)&&void 0!==Op?Op:"none"} (setting ${op.setting?"on":"off"})` : `${null!==(Tp=pp.reason)&&void 0!==Tp?Tp:"none"}, from ${null!==(zp=pp.source)&&void 0!==zp?zp:"none"}`
      }(Mp, mp(), "ios" === (0, Dp.getOperatingSystem)(), cp())))
    }

    function Qp(pp, op, gp) {
      const Zp = Lp.loss();
      if ("none" === Zp) return;
      if ("cap" === Zp) return void Xp("further losses not logged");
      const Tp = mp();
      Xp(function(pp, op, gp, Zp) {
        return `loss (${pp}): ${op}${null===gp?"":` ${vp(gp,Vp)}`}; ${Zp}`
      }(pp, op, gp, `stored ${Wp((0,jp.v)().now)}; holds ${Tp.lossHolds?"yes":"no"}, stops packs ${Tp.lossStopsPack?"yes":"no"}`))
    }
  },
  38036: (pp, op, gp) => {
    function Zp(pp, op) {
      return pp && !op
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  40790: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      f: () => Tp
    });
    const Zp = "renderer",
      Tp = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);