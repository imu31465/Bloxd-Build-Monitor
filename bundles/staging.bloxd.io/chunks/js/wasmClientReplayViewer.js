export const id = 81;
export const ids = [81];
export const modules = {
  40542: (xx, px, gx) => {
    gx.d(px, {
      d: () => sx,
      e: () => ax
    });
    var Zx = gx(757),
      Px = gx(47),
      Ux = gx(11341);
    const bx = "replayFileKeptForReload",
      Fx = "replayFileKeptForReloadAt",
      fx = "replayFileKeptForReloadTab",
      zx = 3e5,
      kx = 5e3;
    async function sx(xx, px) {
      const gx = Date.now(),
        Ux = {
          at: gx,
          bytes: xx,
          source: px
        },
        zx = await Promise.race([(async () => await Px.d.setItem(Fx, gx) && Px.d.setItem(bx, Ux))(), (0, Zx.Z)(kx).then((() => !1))]);
      zx || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const sx = {
        at: gx,
        gs: zx
      };
      Px.g.setItem(fx, sx)
    }
    async function ax() {
      var xx;
      const px = Px.g.getItem(fx);
      null !== px && Px.g.removeItem(fx);
      const gx = Date.now(),
        Zx = await Px.d.getItem(Fx),
        kx = null !== px && gx - px.at <= zx,
        sx = null !== px && Zx === px.at;
      let ax = null;
      if (null !== Zx && (sx || ("number" !== typeof Zx || gx - Zx > zx)) && (ax = kx && sx && px.gs ? await Px.d.getItem(bx) : null, await Promise.all([Px.d.removeItem(Fx), Px.d.removeItem(bx)])), !kx) return null;
      if ((null === (xx = ax) || void 0 === xx ? void 0 : xx.at) !== px.at) throw new Error(Ux.c.replayNotKept.text);
      return {
        bytes: ax.bytes,
        source: ax.source
      }
    }
  },
  40524: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      c: () => Ux,
      e: () => Px
    });
    const Zx = [9];

    function Px(xx) {
      return Zx.includes(xx)
    }

    function Ux(xx) {
      return null !== xx && xx >= 3 && xx < Zx[0]
    }
  },
  40557: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      e: () => Px
    });
    const Zx = "data-replay-ui-active",
      Px = [{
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
  40566: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      f: () => sx,
      g: () => kx
    });
    var Zx = gx(24),
      Px = gx(32),
      Ux = gx(40557);

    function bx() {
      const xx = {};
      for (const {
          group: px
        }
        of Ux.e) xx[px] = !0;
      return xx
    }
    let Fx = bx();

    function fx() {
      Px.m.Ak("replayViewer|uiVisibilityChanged")
    }

    function zx() {
      return Fx
    }

    function kx(xx, px) {
      Fx[xx] !== px && (Fx = {
        ...Fx,
        [xx]: px
      }, "nametag" === xx && Zx.e.set({
        areNametagsHidden: !px
      }), fx())
    }

    function sx() {
      Fx = bx(), Zx.e.set({
        areNametagsHidden: !1
      }), fx()
    }
  },
  67593: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      HOLD_TIMEOUT_MS: () => zx,
      ReplayViewer: () => sx
    });
    var Zx = gx(11341),
      Px = gx(40542),
      Ux = gx(40524),
      bx = gx(40566),
      Fx = gx(6824),
      fx = gx(54508);
    const zx = 1e4,
      kx = new Set(["LN"]);
    class sx {
      constructor(xx) {
        var px;
        this.deps = xx, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (px = xx.now) && void 0 !== px ? px : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Fx.nd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get vk() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Zx.c.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(xx, px) {
        var gx, Ux, bx, fx;
        const {
          client: zx
        } = this.deps;
        if (!this.playback) {
          if (!zx.setPlayback(!0)) throw new Error(Zx.c.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const kx = this.epoch;
        let sx;
        try {
          sx = await zx.open(xx, (() => (0, Px.d)(xx, px)))
        } finally {
          this.loadingOpens--
        }
        if (kx !== this.epoch && "reloading" !== sx) throw new Error(Zx.c.coreStopped.text);
        if ("opening" !== sx) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const xx = function(xx) {
            switch (xx) {
              case "reloading":
                return null;
              case "stopped":
              case Fx.ed.ModuleTrap:
                return Zx.c.coreStopped;
              case Fx.ed.ModuleLoad:
                return Zx.c.viewerLoadFailed;
              case Fx.ed.TooLarge:
                return Zx.c.cantOpen
            }
          }(sx);
          if (null === xx) return;
          throw new Error(xx.text)
        }
        return this.rejectSave(new Error(Zx.c.saveClosed.text)), this.fileName = null !== (gx = null !== (Ux = px.fileName) && void 0 !== Ux ? Ux : null === (bx = px.fileHandle) || void 0 === bx ? void 0 : bx.name) && void 0 !== gx ? gx : null, this.fileHandle = null !== (fx = px.fileHandle) && void 0 !== fx ? fx : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((xx, px) => {
          this.pendingOpen = {
            resolve: xx,
            reject: px
          }
        }))
      }
      play() {
        this.holds.has("LN") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("LN")
      }
      seek(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = this.lastView;
        null !== gx && (px || xx < gx.Hs) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(xx, px)
      }
      setSpeed(xx) {
        this.deps.client.setSpeed(xx)
      }
      setCameraMode(xx) {
        this.deps.client.setCameraMode(xx)
      }
      cycleCameraMode() {
        const xx = this.lastView;
        null !== xx && xx.state !== Fx.nd.None && this.setCameraMode(fx.c[(fx.c.indexOf(xx.cameraMode) + 1) % fx.c.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(xx) {
        this.edited(this.deps.client.setKeyframe(xx))
      }
      moveKeyframe(xx, px) {
        this.edited(this.deps.client.moveKeyframe(xx, px))
      }
      deleteKeyframes(xx, px) {
        this.edited(this.deps.client.deleteKeyframes(xx, px))
      }
      setMark(xx) {
        this.edited(this.deps.client.setMark(xx))
      }
      crop(xx, px) {
        return !(px <= xx) && (null !== this.pendingSave ? (this.deps.notify(Zx.c.saveBusy), !1) : !!this.deps.client.crop(xx, px) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Zx.c.saveBusy.text)) : new Promise(((xx, px) => {
          const gx = {
            resolve: xx,
            reject: px
          };
          this.pendingSave = gx, this.editsAtSave = this.edits, this.deps.client.save((0, fx.d)()).then((xx => {
            this.pendingSave === gx && this.saveStarted(xx)
          }), (xx => {
            this.pendingSave === gx && this.rejectSave(xx instanceof Error ? xx : new Error(String(xx)))
          }))
        }))
      }
      saveStarted(xx) {
        switch (xx) {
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
      markSaved(xx, px) {
        var gx, Zx;
        this.fileHandle = xx, this.fileName = null !== (gx = null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.name) && void 0 !== Zx ? Zx : px) && void 0 !== gx ? gx : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Zx.c.coreStopped.text)), this.rejectSave(new Error(Zx.c.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var xx, px, gx;
        const Zx = this.deps.client.view(),
          Px = Zx !== this.lastView;
        this.lastView = Zx, this.opening && null !== Zx && Zx.state !== Fx.nd.None && Zx.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, bx.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Zx && Zx.state === Fx.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Zx && Zx.state !== Fx.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ux = 0 === this.settleFrames && 0 === (null !== (xx = null === (px = (gx = this.deps).meshPending) || void 0 === px ? void 0 : px.call(gx)) && void 0 !== xx ? xx : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ux && this.release("opening"), this.holds.has("seek") && Ux && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ux && this.release("crop");
        const fx = this.now();
        for (const [bx, Fx] of this.holds) !kx.has(bx) && fx - Fx >= zx && this.release(bx);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Px && this.deps.onChange()
      }
      cropped() {
        (0, bx.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(xx) {
        switch (xx.reason) {
          case Fx.ed.TooLarge:
            break;
          case Fx.ed.Open:
          case Fx.ed.NothingStaged: {
            this.opening = !1, this.release("opening");
            const px = (0, Ux.c)(xx.version) ? Zx.c.replayTooOld : Zx.c.cantOpen;
            null === this.pendingOpen && this.deps.notify(px), this.settleOpen(new Error(px.text));
            break
          }
          case Fx.ed.Crop:
            if (xx.code === Fx.bd.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Zx.c.cropFailed);
            break;
          case Fx.ed.ModuleTrap:
          case Fx.ed.ModuleLoad:
          case Fx.ed.Port:
            this.moduleEnded(xx.reason === Fx.ed.ModuleTrap ? Zx.c.coreStopped : Zx.c.cantOpen);
            break;
          case Fx.ed.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${xx.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(xx) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(xx), this.settleOpen(new Error(xx.text))
      }
      saveDone(xx) {
        const px = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === px || void 0 === px || px.resolve(xx)
      }
      saveFailed(xx) {
        this.rejectSave(new Error(xx ? Zx.c.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(xx) {
        xx && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Zx.c.cropBusy.text)) : this.deps.notify(Zx.c.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(xx) {
        const px = this.pendingOpen;
        this.pendingOpen = null, null === xx ? null === px || void 0 === px || px.resolve() : null === px || void 0 === px || px.reject(xx)
      }
      rejectSave(xx) {
        const px = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === px || void 0 === px || px.reject(xx)
      }
      hold(xx) {
        const px = 0 === this.holds.size;
        this.holds.set(xx, this.now()), px && this.deps.setHoldDraws(!0)
      }
      release(xx) {
        this.holds.delete(xx) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);