export const id = 88;
export const ids = [88];
export const modules = {
  39376: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      noteJsEngine: () => Rs,
      noteJsJoin: () => es,
      noteWasmJoin: () => hs,
      noteWasmPick: () => ys,
      noteWebGpuLoss: () => Ns,
      startWebGpuLossDebug: () => fs
    });
    var Ps = qs(436),
      as = qs(25),
      Ys = qs(4434),
      bs = qs(4478),
      gs = qs(1048),
      vs = qs(90),
      Fs = qs(103),
      zs = qs(4436),
      Xs = qs(36),
      ds = qs(808),
      os = qs(1003),
      Bs = qs(1011),
      Os = qs(1031),
      is = qs(4321),
      Ds = qs(450),
      ts = qs(1018),
      Gs = qs(36335);
    const Zs = 40,
      Us = 160;

    function Qs(ss, Ms) {
      return `"${(ss.length>Ms?`${ss.slice(0,Ms)}...`:ss).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Ws(ss) {
      return ss ? "yes" : "no"
    }

    function Es(ss) {
      var Ms;
      const qs = ss.storedRenderer;
      return [`loss holds ${Ws(ss.lossHolds)}`, `stops packs ${Ws(ss.lossStopsPack)}`, `any loss ${Ws(ss.anyLoss)}`, `old intel ${Ws(ss.oldIntelDriver)}`, `few wasm memories ${Ws(ss.fewWasmMemories)}`, `default off for packs ${Ws(ss.defaultOffForPacks)}`, `default off reason ${null!==(Ms=ss.defaultOffReason)&&void 0!==Ms?Ms:"none"}`, `setting ${ss.setting?"on":"off"} (stored ${null===ss.settingStored?"unset":ss.settingStored?"on":"off"})`, `renderer url ${null===ss.urlRenderer?"none":Qs(ss.urlRenderer,12)}, stored ${null===qs||void 0===qs?"none":Qs(String(qs),12)}`].join(", ")
    }

    function cs(ss) {
      if (null === ss) return "no renderer settled";
      const {
        requested: Ms,
        choice: qs,
        source: Ps,
        fallbackReason: as
      } = ss;
      return `renderer requested ${Ms}, runs ${qs}, from ${Ps}${null===as?"":`, fell back: ${Qs(as,80)}`}`
    }

    function Ss(ss, Ms) {
      return ss ? `stopping packs: iOS, ${null!==Ms&&void 0!==Ms?Ms:1} losses in a row within a day` : "stopping packs"
    }

    function ps(ss) {
      var Ms, qs, Ps;
      return `pick (wasm): backend ${null!==(Ms=ss.backend)&&void 0!==Ms?Ms:"none"}, webgpu fallback ${null!==(qs=ss.reason)&&void 0!==qs?qs:"none"}, from ${null!==(Ps=ss.source)&&void 0!==Ps?Ps:"none"}, storage pull breaks ${Ws(ss.storagePullBreaks)}; packs run ${Ws("webgpu"===ss.backend)}, else ${ss.noWebGpu}`
    }

    function Hs(ss, Ms, qs) {
      return `pack ${null===ss?"(name not read)":Qs(ss,Zs)} ${Ms}${null===qs?"":`, ${qs} variants`}`
    }
    const Ks = "shaderPack:failedWebGpuOff",
      ns = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ss = !this.noPackSaid;
          return this.noPackSaid = !0, ss
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Is = null,
      ks = null,
      xs = 0;

    function Ls(ss) {
      (0, is.k)("webgpuloss", ss)
    }

    function Ts() {
      return {
        lossHolds: (0, Bs.u)(),
        lossStopsPack: (0, Bs.C)(),
        anyLoss: (0, Bs.h)(),
        oldIntelDriver: !0 === Xs.h.getItem(ds.S),
        fewWasmMemories: (0, os.g)(),
        defaultOffForPacks: as.d.isWebGpuDefaultOff(),
        defaultOffReason: as.d.webGpuDefaultOffReason(),
        settingStored: Xs.h.getItem(Ps.uc),
        setting: as.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Fs.currentUrl.getSearchParam(zs.c),
        storedRenderer: Xs.h.getItem(zs.d)
      }
    }

    function ls(ss) {
      return function(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ss || void 0 === ss) return "none";
        if ("object" !== typeof ss) return `unreadable (${typeof ss})`;
        const as = ss,
          Ys = "number" === typeof as.at ? as.at : null,
          bs = ["browser " + (Ms ? "this one" : "another"), null === Ys ? "no time" : `set ${((qs-Ys)/Ds.m).toFixed(1)} h ago`, `losses ${"number"===typeof as.losses?as.losses:"unset (1)"}${null!==Ys&&qs-Ys<Ds.i?", the last within a day":""}`, `first page ${"hidden"===as.firstPage||"visible"===as.firstPage?as.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof as.holdStep?as.holdStep:"unset (1)"}${Ps?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== as.reason || void 0 !== as.message) {
          const ss = "string" === typeof as.reason ? Qs(as.reason, ts.e) : "no reason";
          bs.push(`cause ${ss} ${!0===as.causeSent?"reported":"unreported"}`)
        }
        return bs.join(", ")
      }(ss, function(ss) {
        try {
          return "object" === typeof ss && null !== ss && ss.browser === (0, Bs.g)()
        } catch {
          return !1
        }
      }(ss), Date.now(), "ios" === (0, vs.getOperatingSystem)())
    }

    function As() {
      const ss = (0, Bs.p)().now;
      return "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.losses) ? ss.losses : null
    }

    function fs() {
      const {
        atLoad: ss,
        now: Ms,
        unreported: qs
      } = (0, Bs.p)(), Ps = JSON.stringify(ss) === JSON.stringify(Ms) ? "uz" : `now ${ls(Ms)}`;
      Ls(`load (${gs.J?"wasm":"js"}, os ${(0,vs.getOperatingSystem)()}): stored loss ${ls(ss)}; ${Ps}; cause kept apart ${function(ss,Ms){if(null===ss||void 0===ss)return"none";const{reason:qs,at:Ps}="object"===typeof ss?ss:{},as="number"===typeof Ps?`
        set $ {
          ((Ms - Ps) / Ds.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof qs ? Qs(qs, ts.e) : "no reason"
        }, $ {
          as
        }
        `}((0,Os.i)(),Date.now())}; unreported ${function(ss,Ms){if(null===ss||void 0===ss||"object"!==typeof ss)return"none";const qs=ss;return Ms.map((ss=>`${ss} ${"number"===typeof qs[ss]?qs[ss]:0}`)).join(", ")}(qs,Bs.d)}; webgpu_loss_page ${Bs.x}`), Ls(`load: ${Es(Ts())}; pack expected ${(0,bs.f)(vs.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Rs(ss) {
      Is = ss, Ls(function(ss, Ms, qs) {
        const Ps = ss.setting ? "the setting is on" : (0, Gs.c)(ss.packActive, ss.defaultOffForPacks) ? "the pack forces it" : ss.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Ws(ss.useWebGpu)} (${Ps}); ${cs(Ms)}; webgpu fallback ${null!==qs&&void 0!==qs?qs:"unset"}`
      }(ss, (0, Ys.i)(), (0, vs.getWebGpuFallbackReason)()))
    }

    function ys(ss) {
      ks = ss, Ls(ps(ss))
    }
    async function Cs(ss, Ms, Ps, as) {
      const Ys = ++xs,
        bs = await async function(ss) {
          var Ms, Ps;
          const [{
            shaderPackPage: as,
            harnessShaderPackMode: Ys
          }, {
            getShaderPackPolicy: bs
          }, {
            packRunsIn: gs
          }] = await Promise.all([Promise.resolve().then((() => qs(4441))), qs.e(118).then((() => qs(53989))), qs.e(161).then((() => qs(56002)))]), vs = await as.load();
          if ("none" === vs.status) return null;
          const Fs = null !== (Ms = Ys()) && void 0 !== Ms ? Ms : bs(ss),
            zs = "active" === vs.status ? vs.pack.variants : vs.variants,
            Xs = gs(zs, Fs);
          return {
            text: `${"active"===vs.status?Hs(vs.pack.name,"active",zs.length):Hs(null,`blocked (${vs.messageKey})`,null!==(Ps=null===zs||void 0===zs?void 0:zs.length)&&void 0!==Ps?Ps:null)}; game policy ${Fs}, runs in it ${Xs?"yes":"no"}`,
            runs: Xs
          }
        }(ss);
      if (null === bs) return void(ns.noPack() && Ls(`join ${Ys}: no shader pack on this page (further joins without one not logged)`));
      const gs = ns.join();
      if ("none" === gs) return;
      if ("cap" === gs) return void Ls(`join ${Ys}: further joins not logged`);
      const vs = function(ss) {
          switch (ss.status) {
            case "ok":
              return void 0 === ss.couldntRun ? "joined" : `joined without the pack: ${ss.couldntRun}`;
            case "PM":
              return "PM";
            case "failed":
              return `failed: ${ss.messageKey}`
          }
        }(Ms),
        Fs = ("ok" === Ms.status ? Ms.couldntRun : "failed" === Ms.status ? Ms.messageKey : void 0) === Ks ? `; cause: ${as()}` : "";
      "outcome" !== gs ? (Ls(`join ${Ys}: ${bs.text}`), bs.runs && (Ls(`join ${Ys}: needs WebGPU; ${Ps()}`), Ls(`join ${Ys}: ${Es(Ts())}`)), Ls(`join ${Ys}: ${vs}${Fs}`)) : Ls(`join ${Ys}: ${vs}${Fs}`)
    }

    function es(ss, Ms, qs) {
      var Ps;
      const as = null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.isRunning()) && void 0 !== Ps && Ps;
      return Cs(ss, qs, (() => `Lite runtime ${null===Ms?"no":"yes, running "+(as?"yes":"no")}; ${cs((0,Ys.i)())}`), (() => function(ss, Ms, qs, Ps) {
        if (null === ss) return "engine choice not seen";
        if (!ss.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Ms.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Gs.c)(ss.packActive, ss.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Ms.lossStopsPack) return (Ms.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Ss(qs,Ps)}`
      }(Is, Ts(), "ios" === (0, vs.getOperatingSystem)(), As())))
    }

    function hs(ss, Ms, qs) {
      return Cs(ss, null !== Ms ? {
        status: "failed",
        messageKey: Ms
      } : {
        status: "ok",
        couldntRun: null !== qs && void 0 !== qs ? qs : void 0
      }, (() => null === ks ? "pick not seen" : ps(ks)), (() => function(ss, Ms, qs, Ps) {
        var as, Ys, bs, gs;
        return null === ss ? "pick not seen" : "off_after_loss" === ss.reason ? `off after a loss, ${"pack"===ss.source?Ss(qs,Ps):`from ${null!==(gs=ss.source)&&void 0!==gs?gs:"none"}`}` : "not_requested" === ss.reason ? `not requested, from ${null!==(bs=ss.source)&&void 0!==bs?bs:"none"} (setting ${Ms.setting?"on":"off"})` : `${null!==(as=ss.reason)&&void 0!==as?as:"none"}, from ${null!==(Ys=ss.source)&&void 0!==Ys?Ys:"none"}`
      }(ks, Ts(), "ios" === (0, vs.getOperatingSystem)(), As())))
    }

    function Ns(ss, Ms, qs) {
      const Ps = ns.loss();
      if ("none" === Ps) return;
      if ("cap" === Ps) return void Ls("further losses not logged");
      const as = Ts();
      Ls(function(ss, Ms, qs, Ps) {
        return `loss (${ss}): ${Ms}${null===qs?"":` ${Qs(qs,Us)}`}; ${Ps}`
      }(ss, Ms, qs, `stored ${ls((0,Bs.p)().now)}; holds ${as.lossHolds?"yes":"no"}, stops packs ${as.lossStopsPack?"yes":"no"}`))
    }
  },
  36335: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return ss && !Ms
    }
    qs.d(Ms, {
      c: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);