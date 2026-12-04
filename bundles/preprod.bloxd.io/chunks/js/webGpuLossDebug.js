export const id = 88;
export const ids = [88];
export const modules = {
  39580: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      noteJsEngine: () => os,
      noteJsJoin: () => Qs,
      noteWasmJoin: () => ks,
      noteWasmPick: () => ms,
      noteWebGpuLoss: () => Ps,
      startWebGpuLossDebug: () => ls
    });
    var fs = xs(447),
      Bs = xs(16),
      Gs = xs(4483),
      Ys = xs(4519),
      Xs = xs(1015),
      rs = xs(117),
      Es = xs(131),
      qs = xs(4489),
      Ns = xs(31),
      Ks = xs(791),
      ws = xs(970),
      Ls = xs(976),
      Vs = xs(1003),
      Fs = xs(4348),
      is = xs(456),
      Os = xs(989),
      ps = xs(36551);
    const us = 40,
      gs = 160;

    function es(ss, ds) {
      return `"${(ss.length>ds?`${ss.slice(0,ds)}...`:ss).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Rs(ss) {
      return ss ? "yes" : "no"
    }

    function Ss(ss) {
      var ds;
      const xs = ss.storedRenderer;
      return [`loss holds ${Rs(ss.lossHolds)}`, `stops packs ${Rs(ss.lossStopsPack)}`, `any loss ${Rs(ss.anyLoss)}`, `old intel ${Rs(ss.oldIntelDriver)}`, `few wasm memories ${Rs(ss.fewWasmMemories)}`, `default off for packs ${Rs(ss.defaultOffForPacks)}`, `default off reason ${null!==(ds=ss.defaultOffReason)&&void 0!==ds?ds:"none"}`, `setting ${ss.setting?"on":"off"} (stored ${null===ss.settingStored?"unset":ss.settingStored?"on":"off"})`, `renderer url ${null===ss.urlRenderer?"none":es(ss.urlRenderer,12)}, stored ${null===xs||void 0===xs?"none":es(String(xs),12)}`].join(", ")
    }

    function bs(ss) {
      if (null === ss) return "no renderer settled";
      const {
        requested: ds,
        choice: xs,
        source: fs,
        fallbackReason: Bs
      } = ss;
      return `renderer requested ${ds}, runs ${xs}, from ${fs}${null===Bs?"":`, fell back: ${es(Bs,80)}`}`
    }

    function Ws(ss, ds) {
      return ss ? `stopping packs: iOS, ${null!==ds&&void 0!==ds?ds:1} losses in a row within a day` : "stopping packs"
    }

    function cs(ss) {
      var ds, xs, fs;
      return `pick (wasm): backend ${null!==(ds=ss.backend)&&void 0!==ds?ds:"none"}, webgpu fallback ${null!==(xs=ss.reason)&&void 0!==xs?xs:"none"}, from ${null!==(fs=ss.source)&&void 0!==fs?fs:"none"}, storage pull breaks ${Rs(ss.storagePullBreaks)}; packs run ${Rs("webgpu"===ss.backend)}, else ${ss.noWebGpu}`
    }

    function Hs(ss, ds, xs) {
      return `pack ${null===ss?"(name not read)":es(ss,us)} ${ds}${null===xs?"":`, ${xs} variants`}`
    }
    const vs = "shaderPack:failedWebGpuOff",
      Us = new class {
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
    let Ts = null,
      ys = null,
      Zs = 0;

    function Cs(ss) {
      (0, Fs.k)("webgpuloss", ss)
    }

    function As() {
      return {
        lossHolds: (0, Ls.x)(),
        lossStopsPack: (0, Ls.H)(),
        anyLoss: (0, Ls.h)(),
        oldIntelDriver: !0 === Ns.i.getItem(Ks.V),
        fewWasmMemories: (0, ws.d)(),
        defaultOffForPacks: Bs.c.isWebGpuDefaultOff(),
        defaultOffReason: Bs.c.webGpuDefaultOffReason(),
        settingStored: Ns.i.getItem(fs.Kc),
        setting: Bs.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Es.currentUrl.getSearchParam(qs.d),
        storedRenderer: Ns.i.getItem(qs.h)
      }
    }

    function zs(ss) {
      return function(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ss || void 0 === ss) return "none";
        if ("object" !== typeof ss) return `unreadable (${typeof ss})`;
        const Bs = ss,
          Gs = "number" === typeof Bs.at ? Bs.at : null,
          Ys = ["browser " + (ds ? "this one" : "another"), null === Gs ? "no time" : `set ${((xs-Gs)/is.j).toFixed(1)} h ago`, `losses ${"number"===typeof Bs.losses?Bs.losses:"unset (1)"}${null!==Gs&&xs-Gs<is.g?", the last within a day":""}`, `first page ${"hidden"===Bs.firstPage||"visible"===Bs.firstPage?Bs.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Bs.holdStep?Bs.holdStep:"unset (1)"}${fs?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Bs.reason || void 0 !== Bs.message) {
          const ss = "string" === typeof Bs.reason ? es(Bs.reason, Os.c) : "no reason";
          Ys.push(`cause ${ss} ${!0===Bs.causeSent?"reported":"unreported"}`)
        }
        return Ys.join(", ")
      }(ss, function(ss) {
        try {
          return "object" === typeof ss && null !== ss && ss.browser === (0, Ls.f)()
        } catch {
          return !1
        }
      }(ss), Date.now(), "ios" === (0, rs.getOperatingSystem)())
    }

    function as() {
      const ss = (0, Ls.n)().now;
      return "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.losses) ? ss.losses : null
    }

    function ls() {
      const {
        atLoad: ss,
        now: ds,
        unreported: xs
      } = (0, Ls.n)(), fs = JSON.stringify(ss) === JSON.stringify(ds) ? "KE" : `now ${zs(ds)}`;
      Cs(`load (${Xs.D?"wasm":"js"}, os ${(0,rs.getOperatingSystem)()}): stored loss ${zs(ss)}; ${fs}; cause kept apart ${function(ss,ds){if(null===ss||void 0===ss)return"none";const{reason:xs,at:fs}="object"===typeof ss?ss:{},Bs="number"===typeof fs?`
        set $ {
          ((ds - fs) / is.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof xs ? es(xs, Os.c) : "no reason"
        }, $ {
          Bs
        }
        `}((0,Vs.e)(),Date.now())}; unreported ${function(ss,ds){if(null===ss||void 0===ss||"object"!==typeof ss)return"none";const xs=ss;return ds.map((ss=>`${ss} ${"number"===typeof xs[ss]?xs[ss]:0}`)).join(", ")}(xs,Ls.d)}; webgpu_loss_page ${Ls.A}`), Cs(`load: ${Ss(As())}; pack expected ${(0,Ys.f)(rs.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function os(ss) {
      Ts = ss, Cs(function(ss, ds, xs) {
        const fs = ss.setting ? "the setting is on" : (0, ps.d)(ss.packActive, ss.defaultOffForPacks) ? "the pack forces it" : ss.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Rs(ss.useWebGpu)} (${fs}); ${bs(ds)}; webgpu fallback ${null!==xs&&void 0!==xs?xs:"unset"}`
      }(ss, (0, Gs.i)(), (0, rs.getWebGpuFallbackReason)()))
    }

    function ms(ss) {
      ys = ss, Cs(cs(ss))
    }
    async function Is(ss, ds, fs, Bs) {
      const Gs = ++Zs,
        Ys = await async function(ss) {
          var ds, fs;
          const [{
            shaderPackPage: Bs,
            harnessShaderPackMode: Gs
          }, {
            getShaderPackPolicy: Ys
          }, {
            packRunsIn: Xs
          }] = await Promise.all([Promise.resolve().then((() => xs(4495))), xs.e(118).then((() => xs(53956))), xs.e(161).then((() => xs(55993)))]), rs = await Bs.load();
          if ("none" === rs.status) return null;
          const Es = null !== (ds = Gs()) && void 0 !== ds ? ds : Ys(ss),
            qs = "active" === rs.status ? rs.pack.variants : rs.variants,
            Ns = Xs(qs, Es);
          return {
            text: `${"active"===rs.status?Hs(rs.pack.name,"active",qs.length):Hs(null,`blocked (${rs.messageKey})`,null!==(fs=null===qs||void 0===qs?void 0:qs.length)&&void 0!==fs?fs:null)}; game policy ${Es}, runs in it ${Ns?"yes":"no"}`,
            runs: Ns
          }
        }(ss);
      if (null === Ys) return void(Us.noPack() && Cs(`join ${Gs}: no shader pack on this page (further joins without one not logged)`));
      const Xs = Us.join();
      if ("none" === Xs) return;
      if ("cap" === Xs) return void Cs(`join ${Gs}: further joins not logged`);
      const rs = function(ss) {
          switch (ss.status) {
            case "ok":
              return void 0 === ss.couldntRun ? "joined" : `joined without the pack: ${ss.couldntRun}`;
            case "Wj":
              return "Wj";
            case "failed":
              return `failed: ${ss.messageKey}`
          }
        }(ds),
        Es = ("ok" === ds.status ? ds.couldntRun : "failed" === ds.status ? ds.messageKey : void 0) === vs ? `; cause: ${Bs()}` : "";
      "outcome" !== Xs ? (Cs(`join ${Gs}: ${Ys.text}`), Ys.runs && (Cs(`join ${Gs}: needs WebGPU; ${fs()}`), Cs(`join ${Gs}: ${Ss(As())}`)), Cs(`join ${Gs}: ${rs}${Es}`)) : Cs(`join ${Gs}: ${rs}${Es}`)
    }

    function Qs(ss, ds, xs) {
      var fs;
      const Bs = null !== (fs = null === ds || void 0 === ds ? void 0 : ds.isRunning()) && void 0 !== fs && fs;
      return Is(ss, xs, (() => `Lite runtime ${null===ds?"no":"yes, running "+(Bs?"yes":"no")}; ${bs((0,Gs.i)())}`), (() => function(ss, ds, xs, fs) {
        if (null === ss) return "engine choice not seen";
        if (!ss.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (ds.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, ps.d)(ss.packActive, ss.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!ds.lossStopsPack) return (ds.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Ws(xs,fs)}`
      }(Ts, As(), "ios" === (0, rs.getOperatingSystem)(), as())))
    }

    function ks(ss, ds, xs) {
      return Is(ss, null !== ds ? {
        status: "failed",
        messageKey: ds
      } : {
        status: "ok",
        couldntRun: null !== xs && void 0 !== xs ? xs : void 0
      }, (() => null === ys ? "pick not seen" : cs(ys)), (() => function(ss, ds, xs, fs) {
        var Bs, Gs, Ys, Xs;
        return null === ss ? "pick not seen" : "off_after_loss" === ss.reason ? `off after a loss, ${"pack"===ss.source?Ws(xs,fs):`from ${null!==(Xs=ss.source)&&void 0!==Xs?Xs:"none"}`}` : "not_requested" === ss.reason ? `not requested, from ${null!==(Ys=ss.source)&&void 0!==Ys?Ys:"none"} (setting ${ds.setting?"on":"off"})` : `${null!==(Bs=ss.reason)&&void 0!==Bs?Bs:"none"}, from ${null!==(Gs=ss.source)&&void 0!==Gs?Gs:"none"}`
      }(ys, As(), "ios" === (0, rs.getOperatingSystem)(), as())))
    }

    function Ps(ss, ds, xs) {
      const fs = Us.loss();
      if ("none" === fs) return;
      if ("cap" === fs) return void Cs("further losses not logged");
      const Bs = As();
      Cs(function(ss, ds, xs, fs) {
        return `loss (${ss}): ${ds}${null===xs?"":` ${es(xs,gs)}`}; ${fs}`
      }(ss, ds, xs, `stored ${zs((0,Ls.n)().now)}; holds ${Bs.lossHolds?"yes":"no"}, stops packs ${Bs.lossStopsPack?"yes":"no"}`))
    }
  },
  36551: (ss, ds, xs) => {
    function fs(ss, ds) {
      return ss && !ds
    }
    xs.d(ds, {
      d: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);