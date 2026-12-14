export const id = 83;
export const ids = [83];
export const modules = {
  41760: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      c: () => bp
    });
    var Zp = gp(776),
      Tp = gp(33),
      zp = gp(11990);
    const Op = "replayFileKeptForReload",
      Dp = "replayFileKeptForReloadAt",
      ap = "replayFileKeptForReloadTab",
      Bp = 3e5,
      Ip = 5e3;
    async function lp(pp, op) {
      const gp = Date.now(),
        zp = {
          at: gp,
          bytes: pp,
          source: op
        },
        Bp = await Promise.race([(async () => await Tp.h.setItem(Dp, gp) && Tp.h.setItem(Op, zp))(), (0, Zp.J)(Ip).then((() => !1))]);
      Bp || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const lp = {
        at: gp,
        Ol: Bp
      };
      Tp.n.setItem(ap, lp)
    }
    async function bp() {
      var pp;
      const op = Tp.n.getItem(ap);
      null !== op && Tp.n.removeItem(ap);
      const gp = Date.now(),
        Zp = await Tp.h.getItem(Dp),
        Ip = null !== op && gp - op.at <= Bp,
        lp = null !== op && Zp === op.at;
      let bp = null;
      if (null !== Zp && (lp || ("number" !== typeof Zp || gp - Zp > Bp)) && (bp = Ip && lp && op.Ol ? await Tp.h.getItem(Op) : null, await Promise.all([Tp.h.removeItem(Dp), Tp.h.removeItem(Op)])), !Ip) return null;
      if ((null === (pp = bp) || void 0 === pp ? void 0 : pp.at) !== op.at) throw new Error(zp.c.replayNotKept.text);
      return {
        bytes: bp.bytes,
        source: bp.source
      }
    }
  },
  41755: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp,
      j: () => Tp
    });
    const Zp = [9];

    function Tp(pp) {
      return Zp.includes(pp)
    }

    function zp(pp) {
      return null !== pp && pp >= 3 && pp < Zp[0]
    }
  },
  65156: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      HOLD_TIMEOUT_MS: () => Bp,
      ReplayViewer: () => lp
    });
    var Zp = gp(11990),
      Tp = gp(41760),
      zp = gp(41755),
      Op = gp(6879),
      Dp = gp(7417),
      ap = gp(54222);
    const Bp = 1e4,
      Ip = new Set(["jb"]);
    class lp {
      constructor(pp) {
        var op;
        this.deps = pp, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (op = pp.now) && void 0 !== op ? op : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Dp.Bd.None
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
        return this.cropping ? Zp.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(pp, op) {
        var gp, zp, Op, ap;
        const {
          client: Bp
        } = this.deps;
        if (!this.playback) {
          if (!Bp.setPlayback(!0)) throw new Error(Zp.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Ip = this.epoch;
        let lp;
        try {
          var bp;
          lp = await Bp.open(pp, (() => (0, Tp.b)(pp, op)), null !== (bp = op.followEntityId) && void 0 !== bp ? bp : null)
        } finally {
          this.loadingOpens--
        }
        if (Ip !== this.epoch && "reloading" !== lp) throw new Error(Zp.c.coreStopped.text);
        if ("opening" !== lp) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const pp = function(pp) {
            switch (pp) {
              case "reloading":
                return null;
              case "stopped":
              case Dp.sd.ModuleTrap:
                return Zp.c.coreStopped;
              case Dp.sd.ModuleLoad:
                return Zp.c.viewerLoadFailed;
              case Dp.sd.TooLarge:
                return Zp.c.cantOpen
            }
          }(lp);
          if (null === pp) return;
          throw new Error(pp.text)
        }
        return this.rejectSave(new Error(Zp.c.saveClosed.text)), this.fileName = null !== (gp = null !== (zp = op.fileName) && void 0 !== zp ? zp : null === (Op = op.fileHandle) || void 0 === Op ? void 0 : Op.name) && void 0 !== gp ? gp : null, this.fileHandle = null !== (ap = op.fileHandle) && void 0 !== ap ? ap : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((pp, op) => {
          this.pendingOpen = {
            resolve: pp,
            reject: op
          }
        }))
      }
      play() {
        this.holds.has("jb") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("jb")
      }
      seek(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = this.lastView;
        null !== gp && (op || pp < gp.Ll) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(pp, op)
      }
      setSpeed(pp) {
        this.deps.client.setSpeed(pp)
      }
      setCameraMode(pp) {
        this.deps.client.setCameraMode(pp)
      }
      cycleCameraMode() {
        const pp = this.lastView;
        null !== pp && pp.state !== Dp.Bd.None && this.setCameraMode(ap.e[(ap.e.indexOf(pp.cameraMode) + 1) % ap.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(pp) {
        this.edited(this.deps.client.setKeyframe(pp))
      }
      moveKeyframe(pp, op) {
        this.edited(this.deps.client.moveKeyframe(pp, op))
      }
      deleteKeyframes(pp, op) {
        this.edited(this.deps.client.deleteKeyframes(pp, op))
      }
      setMark(pp) {
        this.edited(this.deps.client.setMark(pp))
      }
      crop(pp, op) {
        return !(op <= pp) && (null !== this.pendingSave ? (this.deps.notify(Zp.c.saveBusy), !1) : !!this.deps.client.crop(pp, op) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Zp.c.saveBusy.text)) : new Promise(((pp, op) => {
          const gp = {
            resolve: pp,
            reject: op
          };
          this.pendingSave = gp, this.editsAtSave = this.edits, this.deps.client.save((0, ap.h)()).then((pp => {
            this.pendingSave === gp && this.saveStarted(pp)
          }), (pp => {
            this.pendingSave === gp && this.rejectSave(pp instanceof Error ? pp : new Error(String(pp)))
          }))
        }))
      }
      saveStarted(pp) {
        switch (pp) {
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
      markSaved(pp, op) {
        var gp, Zp;
        this.fileHandle = pp, this.fileName = null !== (gp = null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.name) && void 0 !== Zp ? Zp : op) && void 0 !== gp ? gp : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Zp.c.coreStopped.text)), this.rejectSave(new Error(Zp.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var pp, op, gp;
        const Zp = this.deps.client.view(),
          Tp = Zp !== this.lastView;
        this.lastView = Zp, this.opening && null !== Zp && Zp.state !== Dp.Bd.None && Zp.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Op.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Zp && Zp.state === Dp.Bd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Zp && Zp.state !== Dp.Bd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const zp = 0 === this.settleFrames && 0 === (null !== (pp = null === (op = (gp = this.deps).meshPending) || void 0 === op ? void 0 : op.call(gp)) && void 0 !== pp ? pp : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && zp && this.release("opening"), this.holds.has("seek") && zp && this.release("seek"), this.holds.has("crop") && !this.cropRunning && zp && this.release("crop");
        const ap = this.now();
        for (const [Op, Dp] of this.holds) !Ip.has(Op) && ap - Dp >= Bp && this.release(Op);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Tp && this.deps.onChange()
      }
      cropped() {
        (0, Op.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(pp) {
        switch (pp.reason) {
          case Dp.sd.TooLarge:
            break;
          case Dp.sd.Open:
          case Dp.sd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const op = (0, zp.h)(pp.version) ? Zp.c.replayTooOld : Zp.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(op), this.settleOpen(new Error(op.text));
            break
          }
          case Dp.sd.Crop:
            if (pp.code === Dp.od.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Zp.c.cropFailed);
            break;
          case Dp.sd.ModuleTrap:
          case Dp.sd.ModuleLoad:
          case Dp.sd.Port:
            this.moduleEnded(pp.reason === Dp.sd.ModuleTrap ? Zp.c.coreStopped : Zp.c.cantOpen);
            break;
          case Dp.sd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${pp.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(pp) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(pp), this.settleOpen(new Error(pp.text))
      }
      saveDone(pp) {
        const op = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === op || void 0 === op || op.resolve(pp)
      }
      saveFailed(pp) {
        this.rejectSave(new Error(pp ? Zp.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(pp) {
        pp && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Zp.c.cropBusy.text)) : this.deps.notify(Zp.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(pp) {
        const op = this.pendingOpen;
        this.pendingOpen = null, null === pp ? null === op || void 0 === op || op.resolve() : null === op || void 0 === op || op.reject(pp)
      }
      rejectSave(pp) {
        const op = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === op || void 0 === op || op.reject(pp)
      }
      hold(pp) {
        const op = 0 === this.holds.size;
        this.holds.set(pp, this.now()), op && this.deps.setHoldDraws(!0)
      }
      release(pp) {
        this.holds.delete(pp) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);