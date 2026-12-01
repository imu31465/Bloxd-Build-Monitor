export const id = 77;
export const ids = [77];
export const modules = {
  39442: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke,
      e: () => ke
    });
    var Be = Pe(666),
      fe = Pe(36),
      Ee = Pe(10410);
    const Ne = "replayFileKeptForReload",
      Qe = "replayFileKeptForReloadAt",
      Fe = "replayFileKeptForReloadTab",
      ge = 3e5,
      Ue = 5e3;
    async function Ke(ee, Me) {
      const Pe = Date.now(),
        Ee = {
          at: Pe,
          bytes: ee,
          source: Me
        },
        ge = await Promise.race([(async () => await fe.g.setItem(Qe, Pe) && fe.g.setItem(Ne, Ee))(), (0, Be.T)(Ue).then((() => !1))]);
      ge || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ke = {
        at: Pe,
        hU: ge
      };
      fe.l.setItem(Fe, Ke)
    }
    async function ke() {
      var ee;
      const Me = fe.l.getItem(Fe);
      null !== Me && fe.l.removeItem(Fe);
      const Pe = Date.now(),
        Be = await fe.g.getItem(Qe),
        Ue = null !== Me && Pe - Me.at <= ge,
        Ke = null !== Me && Be === Me.at;
      let ke = null;
      if (null !== Be && (Ke || ("number" !== typeof Be || Pe - Be > ge)) && (ke = Ue && Ke && Me.hU ? await fe.g.getItem(Ne) : null, await Promise.all([fe.g.removeItem(Qe), fe.g.removeItem(Ne)])), !Ue) return null;
      if ((null === (ee = ke) || void 0 === ee ? void 0 : ee.at) !== Me.at) throw new Error(Ee.b.replayNotKept.text);
      return {
        bytes: ke.bytes,
        source: ke.source
      }
    }
  },
  39425: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      h: () => Ee,
      i: () => fe
    });
    const Be = [9];

    function fe(ee) {
      return Be.includes(ee)
    }

    function Ee(ee) {
      return null !== ee && ee >= 3 && ee < Be[0]
    }
  },
  39457: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe
    });
    const Be = "data-replay-ui-active",
      fe = [{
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
  39466: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      f: () => Ke,
      j: () => Ue
    });
    var Be = Pe(24),
      fe = Pe(26),
      Ee = Pe(39457);

    function Ne() {
      const ee = {};
      for (const {
          group: Me
        }
        of Ee.i) ee[Me] = !0;
      return ee
    }
    let Qe = Ne();

    function Fe() {
      fe.i.cU("replayViewer|uiVisibilityChanged")
    }

    function ge() {
      return Qe
    }

    function Ue(ee, Me) {
      Qe[ee] !== Me && (Qe = {
        ...Qe,
        [ee]: Me
      }, "nametag" === ee && Be.d.set({
        areNametagsHidden: !Me
      }), Fe())
    }

    function Ke() {
      Qe = Ne(), Be.d.set({
        areNametagsHidden: !1
      }), Fe()
    }
  },
  65965: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      HOLD_TIMEOUT_MS: () => ge,
      ReplayViewer: () => Ke
    });
    var Be = Pe(10410),
      fe = Pe(39442),
      Ee = Pe(39425),
      Ne = Pe(39466),
      Qe = Pe(5944),
      Fe = Pe(53261);
    const ge = 1e4,
      Ue = new Set(["rd"]);
    class Ke {
      constructor(ee) {
        var Me;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Me = ee.now) && void 0 !== Me ? Me : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== Qe.ad.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get Gg() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? Be.b.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Me) {
        var Pe, Ee, Ne, Fe;
        const {
          client: ge
        } = this.deps;
        if (!this.playback) {
          if (!ge.setPlayback(!0)) throw new Error(Be.b.cantOpen.text);
          this.playback = !0
        }
        this.hold("opening"), this.loadingOpens++;
        const Ue = this.epoch;
        let Ke;
        try {
          Ke = await ge.open(ee, (() => (0, fe.b)(ee, Me)))
        } finally {
          this.loadingOpens--
        }
        if (Ue !== this.epoch && "reloading" !== Ke) throw new Error(Be.b.coreStopped.text);
        if ("opening" !== Ke) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case Qe.Rc.ModuleTrap:
                return Be.b.coreStopped;
              case Qe.Rc.ModuleLoad:
                return Be.b.viewerLoadFailed;
              case Qe.Rc.TooLarge:
                return Be.b.cantOpen
            }
          }(Ke);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(Be.b.saveClosed.text)), this.fileName = null !== (Pe = null !== (Ee = Me.fileName) && void 0 !== Ee ? Ee : null === (Ne = Me.fileHandle) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : null, this.fileHandle = null !== (Fe = Me.fileHandle) && void 0 !== Fe ? Fe : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Me) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Me
          }
        }))
      }
      play() {
        this.holds.has("rd") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("rd")
      }
      seek(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this.lastView;
        null !== Pe && (Me || ee < Pe.IK) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Me)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== Qe.ad.None && this.setCameraMode(Fe.d[(Fe.d.indexOf(ee.cameraMode) + 1) % Fe.d.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Me) {
        this.edited(this.deps.client.moveKeyframe(ee, Me))
      }
      deleteKeyframes(ee, Me) {
        this.edited(this.deps.client.deleteKeyframes(ee, Me))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Me) {
        return !(Me <= ee) && (null !== this.pendingSave ? (this.deps.notify(Be.b.saveBusy), !1) : !!this.deps.client.crop(ee, Me) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(Be.b.saveBusy.text)) : new Promise(((ee, Me) => {
          const Pe = {
            resolve: ee,
            reject: Me
          };
          this.pendingSave = Pe, this.editsAtSave = this.edits, this.deps.client.save((0, Fe.g)()).then((ee => {
            this.pendingSave === Pe && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === Pe && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
          }))
        }))
      }
      saveStarted(ee) {
        switch (ee) {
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
      markSaved(ee, Me) {
        var Pe, Be;
        this.fileHandle = ee, this.fileName = null !== (Pe = null !== (Be = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== Be ? Be : Me) && void 0 !== Pe ? Pe : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(Be.b.coreStopped.text)), this.rejectSave(new Error(Be.b.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Me, Pe;
        const Be = this.deps.client.view(),
          fe = Be !== this.lastView;
        this.lastView = Be, this.opening && null !== Be && Be.state !== Qe.ad.None && Be.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Ne.f)()), this.cropAsked ? (this.cropAsked = !1, null !== Be && Be.state === Qe.ad.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== Be && Be.state !== Qe.ad.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const Ee = 0 === this.settleFrames && 0 === (null !== (ee = null === (Me = (Pe = this.deps).meshPending) || void 0 === Me ? void 0 : Me.call(Pe)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && Ee && this.release("opening"), this.holds.has("seek") && Ee && this.release("seek"), this.holds.has("crop") && !this.cropRunning && Ee && this.release("crop");
        const Fe = this.now();
        for (const [Ne, Qe] of this.holds) !Ue.has(Ne) && Fe - Qe >= ge && this.release(Ne);
        this.saveRefused && !this.cropping && this.saveFailed(!1), fe && this.deps.onChange()
      }
      cropped() {
        (0, Ne.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case Qe.Rc.TooLarge:
            break;
          case Qe.Rc.Open:
          case Qe.Rc.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Me = (0, Ee.h)(ee.version) ? Be.b.replayTooOld : Be.b.cantOpen;
            null === this.pendingOpen && this.deps.notify(Me), this.settleOpen(new Error(Me.text));
            break
          }
          case Qe.Rc.Crop:
            if (ee.code === Qe.Oc.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(Be.b.cropFailed);
            break;
          case Qe.Rc.ModuleTrap:
          case Qe.Rc.ModuleLoad:
          case Qe.Rc.Port:
            this.moduleEnded(ee.reason === Qe.Rc.ModuleTrap ? Be.b.coreStopped : Be.b.cantOpen);
            break;
          case Qe.Rc.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ee.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ee) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ee), this.settleOpen(new Error(ee.text))
      }
      saveDone(ee) {
        const Me = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Me || void 0 === Me || Me.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? Be.b.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(Be.b.cropBusy.text)) : this.deps.notify(Be.b.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Me = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Me || void 0 === Me || Me.resolve() : null === Me || void 0 === Me || Me.reject(ee)
      }
      rejectSave(ee) {
        const Me = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Me || void 0 === Me || Me.reject(ee)
      }
      hold(ee) {
        const Me = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Me && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);