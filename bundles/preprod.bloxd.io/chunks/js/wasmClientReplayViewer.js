export const id = 86;
export const ids = [86];
export const modules = {
  43378: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      i: () => uk
    });
    var Xk = Ck(435),
      Sk = Ck(34),
      Tk = Ck(10969);
    const wk = "replayFileKeptForReload",
      ik = "replayFileKeptForReloadAt",
      Gk = "replayFileKeptForReloadTab",
      Vk = 3e5,
      Yk = 5e3;
    async function dk(kk, ek) {
      const Ck = Date.now(),
        Tk = {
          at: Ck,
          bytes: kk,
          source: ek
        },
        Vk = await Promise.race([(async () => await Sk.d.setItem(ik, Ck) && Sk.d.setItem(wk, Tk))(), (0, Xk.P)(Yk).then((() => !1))]);
      Vk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const dk = {
        at: Ck,
        od: Vk
      };
      Sk.g.setItem(Gk, dk)
    }
    async function uk() {
      var kk;
      const ek = Sk.g.getItem(Gk);
      null !== ek && Sk.g.removeItem(Gk);
      const Ck = Date.now(),
        Xk = await Sk.d.getItem(ik),
        Yk = null !== ek && Ck - ek.at <= Vk,
        dk = null !== ek && Xk === ek.at;
      let uk = null;
      if (null !== Xk && (dk || ("number" !== typeof Xk || Ck - Xk > Vk)) && (uk = Yk && dk && ek.od ? await Sk.d.getItem(wk) : null, await Promise.all([Sk.d.removeItem(ik), Sk.d.removeItem(wk)])), !Yk) return null;
      if ((null === (kk = uk) || void 0 === kk ? void 0 : kk.at) !== ek.at) throw new Error(Tk.d.replayNotKept.text);
      return {
        bytes: uk.bytes,
        source: uk.source
      }
    }
  },
  43372: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      g: () => Tk,
      i: () => Sk
    });
    const Xk = [9];

    function Sk(kk) {
      return Xk.includes(kk)
    }

    function Tk(kk) {
      return null !== kk && kk >= 3 && kk < Xk[0]
    }
  },
  11002: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      d: () => ik
    });
    var Xk = Ck(10978);
    const Sk = (new TextEncoder).encode("BLXFOLLO"),
      Tk = "w",
      wk = "m";

    function ik(kk, ek) {
      if (null === ek || !Xk.b.test(ek.nX)) return kk;
      const Ck = (new TextEncoder).encode(`${ek.whole?Tk:wk}${ek.nX}`),
        ik = new Uint8Array(kk.length + Ck.length + 1 + Sk.length);
      return ik.set(kk), ik.set(Ck, kk.length), ik[kk.length + Ck.length] = Ck.length, ik.set(Sk, kk.length + Ck.length + 1), ik
    }

    function Gk(kk, ek) {
      var Ck;
      const ik = null !== (Ck = ek.followEntityId) && void 0 !== Ck ? Ck : null;
      return null !== ik ? {
        nX: ik,
        whole: !0 === ek.fromStart
      } : void 0 === ek.matchKey ? function(kk) {
        const ek = kk.length - Sk.length - 1,
          Ck = Sk.every(((Ck, Xk) => kk[ek + 1 + Xk] === Ck));
        if (ek < 0 || !Ck || kk[ek] > ek) return null;
        const ik = (new TextDecoder).decode(kk.subarray(ek - kk[ek], ek)),
          Gk = ik.slice(1);
        return ik[0] !== Tk && ik[0] !== wk || !Xk.b.test(Gk) ? null : {
          nX: Gk,
          whole: ik[0] === Tk
        }
      }(kk) : null
    }
  },
  66100: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      HOLD_TIMEOUT_MS: () => dk,
      ReplayViewer: () => Kk
    });
    var Xk = Ck(10969),
      Sk = Ck(43378),
      Tk = Ck(11002),
      wk = Ck(43372),
      ik = Ck(7253),
      Gk = Ck(8610),
      Vk = Ck(54926);
    class Yk {
      constructor() {
        this.asOpened = null, this.now = null, this.mark = null
      }
      get current() {
        return this.now
      }
      opening(kk) {
        this.asOpened = kk, this.now = null
      }
      opened(kk) {
        this.now = this.asOpened && {
          nX: this.asOpened.nX,
          whole: null === kk
        }, this.mark = kk
      }
      throughout() {
        return null === this.asOpened ? null : (this.now = {
          nX: this.asOpened.nX,
          whole: !0
        }, this.asOpened.nX)
      }
      markSet(kk) {
        var ek, Ck;
        (null === kk || void 0 === kk ? void 0 : kk.inTick) === (null === (ek = this.mark) || void 0 === ek ? void 0 : ek.inTick) && (null === kk || void 0 === kk ? void 0 : kk.outTick) === (null === (Ck = this.mark) || void 0 === Ck ? void 0 : Ck.outTick) || this.dropOverMark()
      }
      cropped() {
        this.dropOverMark()
      }
      dropOverMark() {
        var kk;
        !1 === (null === (kk = this.now) || void 0 === kk ? void 0 : kk.whole) && (this.now = null)
      }
    }
    const dk = 1e4,
      uk = new Set(["Wu"]);
    class Kk {
      constructor(kk) {
        var ek;
        this.deps = kk, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.following = new Yk, this.followThroughoutOnOpen = !1, this.lastView = null, this.now = void 0, this.now = null !== (ek = kk.now) && void 0 !== ek ? ek : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Gk.Rd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Xk.d.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(kk, ek) {
        var Ck, wk, ik, Vk;
        const {
          client: Yk
        } = this.deps;
        if (!this.playback) {
          if (!Yk.setPlayback(!0)) throw new Error(Xk.d.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const dk = this.epoch,
          uk = (0, Tk.c)(kk, ek);
        let Kk;
        try {
          var Qk;
          Kk = await Yk.open(kk, (() => (0, Sk.e)(kk, ek)), null !== (Qk = null === uk || void 0 === uk ? void 0 : uk.nX) && void 0 !== Qk ? Qk : null)
        } finally {
          this.loadingOpens--
        }
        if (dk !== this.epoch && "reloading" !== Kk) throw new Error(Xk.d.coreStopped.text);
        if ("opening" !== Kk) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const kk = function(kk) {
            switch (kk) {
              case "reloading":
                return null;
              case "stopped":
              case Gk.Fd.ModuleTrap:
                return Xk.d.coreStopped;
              case Gk.Fd.ModuleLoad:
                return Xk.d.viewerLoadFailed;
              case Gk.Fd.TooLarge:
                return Xk.d.cantOpen
            }
          }(Kk);
          if (null === kk) return;
          throw new Error(kk.text)
        }
        return this.rejectSave(new Error(Xk.d.saveClosed.text)), this.fileName = null !== (Ck = null !== (wk = ek.fileName) && void 0 !== wk ? wk : null === (ik = ek.fileHandle) || void 0 === ik ? void 0 : ik.name) && void 0 !== Ck ? Ck : null, this.fileHandle = null !== (Vk = ek.fileHandle) && void 0 !== Vk ? Vk : null, this.following.opening(uk), this.followThroughoutOnOpen = !0 === (null === uk || void 0 === uk ? void 0 : uk.whole) && !0 !== ek.fromStart, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((kk, ek) => {
          this.pendingOpen = {
            resolve: kk,
            reject: ek
          }
        }))
      }
      play() {
        this.holds.has("Wu") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Wu")
      }
      seek(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = this.lastView;
        null !== Ck && (ek || kk < Ck.pd) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(kk, ek)
      }
      setSpeed(kk) {
        this.deps.client.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.client.setCameraMode(kk)
      }
      cycleCameraMode() {
        const kk = this.lastView;
        null !== kk && kk.state !== Gk.Rd.None && this.setCameraMode(Vk.b[(Vk.b.indexOf(kk.cameraMode) + 1) % Vk.b.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(kk) {
        this.edited(this.deps.client.setKeyframe(kk))
      }
      moveKeyframe(kk, ek) {
        this.edited(this.deps.client.moveKeyframe(kk, ek))
      }
      deleteKeyframes(kk, ek) {
        this.edited(this.deps.client.deleteKeyframes(kk, ek))
      }
      setMark(kk) {
        let {
          edit: ek = !0
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = this.deps.client.setMark(kk);
        Ck && !this.cropping && this.following.markSet(kk), ek && this.edited(Ck)
      }
      playFromStart() {
        this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.seek(0, !0)
      }
      followThroughout() {
        const kk = this.following.throughout();
        null !== kk && this.deps.client.follow(kk)
      }
      crop(kk, ek) {
        return !(ek <= kk) && (null !== this.pendingSave ? (this.deps.notify(Xk.d.saveBusy), !1) : !!this.deps.client.crop(kk, ek) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Xk.d.saveBusy.text)) : new Promise(((kk, ek) => {
          let Ck = null;
          const Xk = {
            resolve: ek => {
              kk((0, Tk.d)(ek, Ck))
            },
            reject: ek
          };
          this.pendingSave = Xk, this.editsAtSave = this.edits, this.deps.client.save((0, Vk.d)()).then((kk => {
            this.pendingSave === Xk && (Ck = this.following.current, this.saveStarted(kk))
          }), (kk => {
            this.pendingSave === Xk && this.rejectSave(kk instanceof Error ? kk : new Error(String(kk)))
          }))
        }))
      }
      saveStarted(kk) {
        switch (kk) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(kk, ek) {
        var Ck, Xk;
        this.fileHandle = kk, this.fileName = null !== (Ck = null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.name) && void 0 !== Xk ? Xk : ek) && void 0 !== Ck ? Ck : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Xk.d.coreStopped.text)), this.rejectSave(new Error(Xk.d.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var kk, ek, Ck;
        const Xk = this.deps.client.view(),
          Sk = Xk !== this.lastView;
        this.lastView = Xk, this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.opening && null !== Xk && Xk.state !== Gk.Rd.None && Xk.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.followOpened(Xk), this.settleOpen(null), (0, ik.g)()), this.cropAsked ? (this.cropAsked = !1, null !== Xk && Xk.state === Gk.Rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Xk && Xk.state !== Gk.Rd.Cropping && (this.cropRunning = !1, this.cropped()), this.settleFrames > 0 && this.settleFrames--;
        const Tk = 0 === this.settleFrames && 0 === (null !== (kk = null === (ek = (Ck = this.deps).meshPending) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Tk && this.release("opening"), this.holds.has("seek") && Tk && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Tk && this.release("crop");
        const wk = this.now();
        for (const [ik, Gk] of this.holds) !uk.has(ik) && wk - Gk >= dk && this.release(ik);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Sk && this.deps.onChange()
      }
      followOpened(kk) {
        let {
          mark: ek,
          pd: Ck
        } = kk;
        this.following.opened(ek), null !== ek && this.followThroughoutOnOpen && (this.setMark(null, {
          edit: !1
        }), this.followThroughout(), this.setMark(ek, {
          edit: !1
        }), (Ck < ek.inTick || Ck > ek.outTick) && this.seek(Ck, !0))
      }
      cropped() {
        (0, ik.g)(), this.following.cropped(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(kk) {
        switch (kk.reason) {
          case Gk.Fd.TooLarge:
            break;
          case Gk.Fd.Open:
          case Gk.Fd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const ek = (0, wk.g)(kk.version) ? Xk.d.replayTooOld : Xk.d.cantOpen;
            null === this.pendingOpen && this.deps.notify(ek), this.settleOpen(new Error(ek.text));
            break
          }
          case Gk.Fd.Crop:
            if (kk.code === Gk.Ed.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Xk.d.cropFailed);
            break;
          case Gk.Fd.ModuleTrap:
          case Gk.Fd.ModuleLoad:
          case Gk.Fd.Port:
            this.moduleEnded(kk.reason === Gk.Fd.ModuleTrap ? Xk.d.coreStopped : Xk.d.cantOpen);
            break;
          case Gk.Fd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${kk.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(kk) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(kk), this.settleOpen(new Error(kk.text))
      }
      saveDone(kk) {
        const ek = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ek || void 0 === ek || ek.resolve(kk)
      }
      saveFailed(kk) {
        this.rejectSave(new Error(kk ? Xk.d.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(kk) {
        kk && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Xk.d.cropBusy.text)) : this.deps.notify(Xk.d.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(kk) {
        const ek = this.pendingOpen;
        this.pendingOpen = null, null === kk ? null === ek || void 0 === ek || ek.resolve() : null === ek || void 0 === ek || ek.reject(kk)
      }
      rejectSave(kk) {
        const ek = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === ek || void 0 === ek || ek.reject(kk)
      }
      hold(kk) {
        const ek = 0 === this.holds.size;
        this.holds.set(kk, this.now()), ek && this.deps.setHoldDraws(!0)
      }
      release(kk) {
        this.holds.delete(kk) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  },
  10978: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      d: () => wk,
      f: () => Sk,
      j: () => uk
    });
    const Xk = {
      reason: "matchNotKept"
    };

    function Sk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Xk.reason
    }
    const Tk = "replays/m/",
      wk = 7776e6,
      ik = "A-Za-z0-9_",
      Gk = new RegExp(`^${Tk.replace(/\//g,"\\/")}\\d{8}\\/[${ik}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Vk(kk) {
      return "string" === typeof kk && Gk.test(kk)
    }
    const Yk = /^[0-9A-Za-z_-]{1,24}$/;
    const dk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gk.source})|(${dk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function uk(kk) {
      return Vk(kk) || function(kk) {
        return "string" === typeof kk && dk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);