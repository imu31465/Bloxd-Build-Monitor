export const id = 81;
export const ids = [81];
export const modules = {
  40500: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      c: () => wb
    });
    var Yb = Qb(745),
      Vb = Qb(40),
      Hb = Qb(11163);
    const Sb = "replayFileKeptForReload",
      rb = "replayFileKeptForReloadAt",
      fb = "replayFileKeptForReloadTab",
      mb = 3e5,
      Ab = 5e3;
    async function Fb(bb, Lb) {
      const Qb = Date.now(),
        Hb = {
          at: Qb,
          bytes: bb,
          source: Lb
        },
        mb = await Promise.race([(async () => await Vb.f.setItem(rb, Qb) && Vb.f.setItem(Sb, Hb))(), (0, Yb.S)(Ab).then((() => !1))]);
      mb || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Fb = {
        at: Qb,
        SF: mb
      };
      Vb.m.setItem(fb, Fb)
    }
    async function wb() {
      var bb;
      const Lb = Vb.m.getItem(fb);
      null !== Lb && Vb.m.removeItem(fb);
      const Qb = Date.now(),
        Yb = await Vb.f.getItem(rb),
        Ab = null !== Lb && Qb - Lb.at <= mb,
        Fb = null !== Lb && Yb === Lb.at;
      let wb = null;
      if (null !== Yb && (Fb || ("number" !== typeof Yb || Qb - Yb > mb)) && (wb = Ab && Fb && Lb.SF ? await Vb.f.getItem(Sb) : null, await Promise.all([Vb.f.removeItem(rb), Vb.f.removeItem(Sb)])), !Ab) return null;
      if ((null === (bb = wb) || void 0 === bb ? void 0 : bb.at) !== Lb.at) throw new Error(Hb.e.replayNotKept.text);
      return {
        bytes: wb.bytes,
        source: wb.source
      }
    }
  },
  40485: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      g: () => Hb,
      h: () => Vb
    });
    const Yb = [9];

    function Vb(bb) {
      return Yb.includes(bb)
    }

    function Hb(bb) {
      return null !== bb && bb >= 3 && bb < Yb[0]
    }
  },
  40508: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      d: () => Vb
    });
    const Yb = "data-replay-ui-active",
      Vb = [{
        group: "middleTextTop",
        dataAttr: "data-replay-hide-middle-text-top",
        label: "Middle text top"
      }, {
        group: "middleTextUpper",
        dataAttr: "data-replay-hide-middle-text-upper",
        label: "Middle text upper"
      }, {
        group: "middleTextLower",
        dataAttr: "data-replay-hide-middle-text-lower",
        label: "Middle text lower"
      }, {
        group: "rightInfoText",
        dataAttr: "data-replay-hide-right-info-text",
        label: "Right info text"
      }, {
        group: "crosshair",
        dataAttr: "data-replay-hide-crosshair",
        label: "Crosshair"
      }, {
        group: "flyingMiddleText",
        dataAttr: "data-replay-hide-flying-middle-text",
        label: "Flying middle text"
      }, {
        group: "hotbar",
        dataAttr: "data-replay-hide-hotbar",
        label: "Hotbar (shop, inventory, item name)"
      }, {
        group: "auraBar",
        dataAttr: "data-replay-hide-aura-bar",
        label: "Aura XP bar"
      }, {
        group: "healthAndShield",
        dataAttr: "data-replay-hide-health-and-shield",
        label: "Health bar and shield bar"
      }, {
        group: "effectInfo",
        dataAttr: "data-replay-hide-effect-info",
        label: "Effect info"
      }, {
        group: "nametag",
        dataAttr: null,
        label: "Nametags"
      }, {
        group: "everythingElse",
        dataAttr: "data-replay-hide-everything-else",
        label: "Everything else"
      }]
  },
  40516: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      f: () => Fb,
      g: () => Ab
    });
    var Yb = Qb(23),
      Vb = Qb(30),
      Hb = Qb(40508);

    function Sb() {
      const bb = {};
      for (const {
          group: Lb
        }
        of Hb.d) bb[Lb] = !0;
      return bb
    }
    let rb = Sb();

    function fb() {
      Vb.i.YF("replayViewer|uiVisibilityChanged")
    }

    function mb() {
      return rb
    }

    function Ab(bb, Lb) {
      rb[bb] !== Lb && (rb = {
        ...rb,
        [bb]: Lb
      }, "nametag" === bb && Yb.c.set({
        areNametagsHidden: !Lb
      }), fb())
    }

    function Fb() {
      rb = Sb(), Yb.c.set({
        areNametagsHidden: !1
      }), fb()
    }
  },
  68010: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      HOLD_TIMEOUT_MS: () => mb,
      ReplayViewer: () => Fb
    });
    var Yb = Qb(11163),
      Vb = Qb(40500),
      Hb = Qb(40485),
      Sb = Qb(40516),
      rb = Qb(6814),
      fb = Qb(54638);
    const mb = 1e4,
      Ab = new Set(["FG"]);
    class Fb {
      constructor(bb) {
        var Lb;
        this.deps = bb, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Lb = bb.now) && void 0 !== Lb ? Lb : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== rb.rd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get zA() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Yb.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(bb, Lb) {
        var Qb, Hb, Sb, fb;
        const {
          client: mb
        } = this.deps;
        if (!this.playback) {
          if (!mb.setPlayback(!0)) throw new Error(Yb.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const Ab = this.epoch;
        let Fb;
        try {
          Fb = await mb.open(bb, (() => (0, Vb.b)(bb, Lb)))
        } finally {
          this.loadingOpens--
        }
        if (Ab !== this.epoch && "reloading" !== Fb) throw new Error(Yb.e.coreStopped.text);
        if ("opening" !== Fb) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const bb = function(bb) {
            switch (bb) {
              case "reloading":
                return null;
              case "stopped":
              case rb.ld.ModuleTrap:
                return Yb.e.coreStopped;
              case rb.ld.ModuleLoad:
                return Yb.e.viewerLoadFailed;
              case rb.ld.TooLarge:
                return Yb.e.cantOpen
            }
          }(Fb);
          if (null === bb) return;
          throw new Error(bb.text)
        }
        return this.rejectSave(new Error(Yb.e.saveClosed.text)), this.fileName = null !== (Qb = null !== (Hb = Lb.fileName) && void 0 !== Hb ? Hb : null === (Sb = Lb.fileHandle) || void 0 === Sb ? void 0 : Sb.name) && void 0 !== Qb ? Qb : null, this.fileHandle = null !== (fb = Lb.fileHandle) && void 0 !== fb ? fb : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((bb, Lb) => {
          this.pendingOpen = {
            resolve: bb,
            reject: Lb
          }
        }))
      }
      play() {
        this.holds.has("FG") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("FG")
      }
      seek(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = this.lastView;
        null !== Qb && (Lb || bb < Qb.pF) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(bb, Lb)
      }
      setSpeed(bb) {
        this.deps.client.setSpeed(bb)
      }
      setCameraMode(bb) {
        this.deps.client.setCameraMode(bb)
      }
      cycleCameraMode() {
        const bb = this.lastView;
        null !== bb && bb.state !== rb.rd.None && this.setCameraMode(fb.c[(fb.c.indexOf(bb.cameraMode) + 1) % fb.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(bb) {
        this.edited(this.deps.client.setKeyframe(bb))
      }
      moveKeyframe(bb, Lb) {
        this.edited(this.deps.client.moveKeyframe(bb, Lb))
      }
      deleteKeyframes(bb, Lb) {
        this.edited(this.deps.client.deleteKeyframes(bb, Lb))
      }
      setMark(bb) {
        this.edited(this.deps.client.setMark(bb))
      }
      crop(bb, Lb) {
        return !(Lb <= bb) && (null !== this.pendingSave ? (this.deps.notify(Yb.e.saveBusy), !1) : !!this.deps.client.crop(bb, Lb) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Yb.e.saveBusy.text)) : new Promise(((bb, Lb) => {
          const Qb = {
            resolve: bb,
            reject: Lb
          };
          this.pendingSave = Qb, this.editsAtSave = this.edits, this.deps.client.save((0, fb.e)()).then((bb => {
            this.pendingSave === Qb && this.saveStarted(bb)
          }), (bb => {
            this.pendingSave === Qb && this.rejectSave(bb instanceof Error ? bb : new Error(String(bb)))
          }))
        }))
      }
      saveStarted(bb) {
        switch (bb) {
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
      markSaved(bb, Lb) {
        var Qb, Yb;
        this.fileHandle = bb, this.fileName = null !== (Qb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.name) && void 0 !== Yb ? Yb : Lb) && void 0 !== Qb ? Qb : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Yb.e.coreStopped.text)), this.rejectSave(new Error(Yb.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var bb, Lb, Qb;
        const Yb = this.deps.client.view(),
          Vb = Yb !== this.lastView;
        this.lastView = Yb, this.opening && null !== Yb && Yb.state !== rb.rd.None && Yb.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Sb.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Yb && Yb.state === rb.rd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Yb && Yb.state !== rb.rd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Hb = 0 === this.settleFrames && 0 === (null !== (bb = null === (Lb = (Qb = this.deps).meshPending) || void 0 === Lb ? void 0 : Lb.call(Qb)) && void 0 !== bb ? bb : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Hb && this.release("opening"), this.holds.has("seek") && Hb && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Hb && this.release("crop");
        const fb = this.now();
        for (const [Sb, rb] of this.holds) !Ab.has(Sb) && fb - rb >= mb && this.release(Sb);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Vb && this.deps.onChange()
      }
      cropped() {
        (0, Sb.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(bb) {
        switch (bb.reason) {
          case rb.ld.TooLarge:
            break;
          case rb.ld.Open:
          case rb.ld.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Lb = (0, Hb.g)(bb.version) ? Yb.e.replayTooOld : Yb.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Lb), this.settleOpen(new Error(Lb.text));
            break
          }
          case rb.ld.Crop:
            if (bb.code === rb.hd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Yb.e.cropFailed);
            break;
          case rb.ld.ModuleTrap:
          case rb.ld.ModuleLoad:
          case rb.ld.Port:
            this.moduleEnded(bb.reason === rb.ld.ModuleTrap ? Yb.e.coreStopped : Yb.e.cantOpen);
            break;
          case rb.ld.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${bb.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(bb) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(bb), this.settleOpen(new Error(bb.text))
      }
      saveDone(bb) {
        const Lb = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lb || void 0 === Lb || Lb.resolve(bb)
      }
      saveFailed(bb) {
        this.rejectSave(new Error(bb ? Yb.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(bb) {
        bb && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Yb.e.cropBusy.text)) : this.deps.notify(Yb.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(bb) {
        const Lb = this.pendingOpen;
        this.pendingOpen = null, null === bb ? null === Lb || void 0 === Lb || Lb.resolve() : null === Lb || void 0 === Lb || Lb.reject(bb)
      }
      rejectSave(bb) {
        const Lb = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Lb || void 0 === Lb || Lb.reject(bb)
      }
      hold(bb) {
        const Lb = 0 === this.holds.size;
        this.holds.set(bb, this.now()), Lb && this.deps.setHoldDraws(!0)
      }
      release(bb) {
        this.holds.delete(bb) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);