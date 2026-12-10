export const id = 38;
export const ids = [38];
export const modules = {
  11218: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      d: () => Lf,
      h: () => nf,
      l: () => af
    });
    var bf = If(2439);

    function ef() {
      var ff, tf;
      return null !== (ff = null === (tf = bf.d.get("_spectatorHud")) || void 0 === tf ? void 0 : tf.watchingId) && void 0 !== ff ? ff : null
    }

    function Lf() {
      return null !== ef()
    }

    function nf(ff) {
      return function() {
        Lf() || ff(...arguments)
      }
    }

    function Ef(ff, tf) {
      if (null === ff || void 0 === ff) return !1;
      const If = ef();
      return null === If ? tf(ff) : `${ff}` === `${If}`
    }

    function af(ff) {
      let tf = ef();
      return bf.d.subscribe("_spectatorHud", (() => {
        const If = ef();
        If !== tf && (tf = If, ff(If))
      }))
    }
  },
  10676: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => ef,
      i: () => Lf,
      m: () => zf,
      o: () => Df,
      p: () => df,
      s: () => Ef,
      u: () => bf,
      x: () => uf,
      z: () => Xf
    });
    const bf = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      ef = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: bf
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Lf = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      nf = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Ef = ff => {
        var tf;
        return null !== (tf = nf.find((tf => tf.includes(ff)))) && void 0 !== tf ? tf : [ff]
      },
      af = Object.fromEntries(ef.flatMap((ff => {
        let {
          group: tf,
          actions: If
        } = ff;
        return If.map((ff => [ff, tf]))
      }))),
      df = ff => af[ff],
      sf = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Df = ff => {
        var tf;
        return [df(ff), ...null !== (tf = sf[ff]) && void 0 !== tf ? tf : []]
      },
      zf = new Set(["menu", "inventory", "keyboard"]),
      uf = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      Xf = new Set(["forward", "backward", "left", "right"])
  },
  10670: (ff, tf, If) => {
    If.d(tf, {
      A: () => Bf,
      E: () => sf,
      H: () => lf,
      J: () => Af,
      c: () => Uf,
      g: () => Tf,
      h: () => zf,
      j: () => uf,
      l: () => Vf,
      m: () => Yf,
      n: () => Qf,
      r: () => rf,
      s: () => Sf,
      t: () => Kf,
      x: () => Jf
    });
    var bf = If(10676),
      ef = If(10678),
      Lf = If(10652),
      nf = If(10697);
    const Ef = ff => {
        var tf, If;
        return null !== (tf = null === (If = bf.d.find((tf => {
          let [If] = tf;
          return If === ff
        }))) || void 0 === If ? void 0 : If[1]) && void 0 !== tf ? tf : ff
      },
      af = (ff, tf) => {
        var If;
        const ef = Ef(tf);
        return null !== (If = ff[ef]) && void 0 !== If ? If : bf.i[ef]
      },
      df = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ff => {
        let [tf, If] = ff;
        return [
          [tf, If],
          [If, tf]
        ]
      }))),
      sf = (ff, tf) => null !== ff && void 0 !== ff ? ff : "nintendo" === tf,
      Df = ff => sf((0, ef.g)().swapConfirmBack, (0, ef.k)()) && df.get(ff) || ff,
      zf = ff => af((0, ef.g)().bindings, Df(ff)),
      uf = ff => bf.i[Ef(Df(ff))],
      Xf = Object.keys(bf.i),
      of = ff => "gameplay" === (0, bf.p)(ff) ? ["gameplay"] : (0, bf.o)(ff),
      Cf = (ff, tf) => {
        const If = of(tf);
        return of(ff).some((ff => If.includes(ff)))
      },
      wf = (ff, tf, If) => {
        const ef = af(ff, tf),
          nf = new Set((0, bf.s)(tf)),
          df = [...nf];
        for (let bf = df.pop(); bf; bf = df.pop())
          for (const tf of Xf) {
            const Lf = af(ff, tf);
            nf.has(tf) || Lf !== If && Lf !== ef || !Cf(bf, tf) || (nf.add(tf), df.push(tf))
          }
        const sf = {
          ...ff
        };
        for (const Df of nf) {
          const tf = af(ff, Df) === ef ? If : ef,
            nf = (0, bf.o)(Df).some((ff => bf.m.has(ff)));
          if ((0, Lf.L)(tf) && nf) return null;
          sf[Ef(Df)] = tf
        }
        for (const Lf of Object.keys(sf)) sf[Lf] === bf.i[Lf] && delete sf[Lf];
        return sf
      },
      Uf = (ff, tf) => null !== wf((0, ef.g)().bindings, Df(ff), tf),
      Jf = (ff, tf) => {
        if (zf(ff) === tf) return !0;
        const If = wf((0, ef.g)().bindings, Df(ff), tf);
        return !!If && ((0, ef.m)({
          bindings: If
        }), !0)
      },
      rf = (ff, tf) => {
        const If = (0, bf.s)(tf);
        return Xf.filter((tf => Ef(tf) === tf && !If.includes(tf) && af(ff, Df(tf)) !== zf(tf)))
      },
      Tf = ["southpaw", "triggersSwapped"],
      Of = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      kf = ff => Object.keys(Of[ff]),
      Kf = (ff, tf) => "southpaw" === ff ? tf.swapSticks : kf(ff).every((If => af(tf.bindings, If) === Of[ff][If])),
      lf = (ff, tf) => {
        const If = (0, ef.g)();
        let Lf = If.bindings;
        for (const ef of kf(ff)) {
          const If = tf ? Of[ff][ef] : bf.i[ef];
          if (Lf = wf(Lf, ef, If), !Lf) return !1
        }
        return (0, ef.m)({
          swapSticks: "southpaw" === ff ? tf : If.swapSticks,
          bindings: Lf
        }), !0
      },
      Bf = () => {
        (0, ef.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Qf = () => (0, ef.g)().swapSticks ? "RightStick" : "LeftStick",
      Yf = () => (0, ef.g)().swapSticks ? "LeftStick" : "RightStick",
      Af = ff => (0, ef.g)().swapSticks && (0, Lf.L)(ff),
      Sf = ff => Af(ff) ? Qf() : Yf(),
      Vf = ff => {
        if (bf.z.has(ff)) return Qf();
        const tf = bf.x[ff];
        return tf && ("leaderboard" !== tf || (0, nf.e)(ff, (0, nf.b)())) ? zf(tf) : null
      }
  },
  10638: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      ControllerCategory: () => KE,
      ControllerGlyph: () => Ke,
      ControllerRoot: () => Tn,
      PadLobbyShortcuts: () => Nn,
      PadSneakChip: () => An,
      PadTooltip: () => Vn,
      attachPressToContinue: () => pn,
      getBoundButton: () => sf.h,
      getControllerSettings: () => zf.g,
      getGlyphForNoaAction: () => sf.l,
      getInventoryCursorState: () => BE,
      getMenuShortcutButton: () => WI,
      getPadGlyphIconName: () => Bn,
      getPadGlyphIconUrl: () => Qn,
      getPadRepeatTiming: () => of.d,
      handOverPadFocus: () => YE,
      hasActivePad: () => lE,
      isPadSteppingSlots: () => QE
    });
    const bf = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var ef = If(1379),
      Lf = If(1720),
      nf = If(10646),
      Ef = If(88),
      af = If(22),
      df = If(28),
      sf = If(10670),
      Df = If(10702),
      zf = If(10678),
      uf = If(10709),
      Xf = If(10652),
      of = If(11154),
      Cf = If(11158),
      wf = If(2047);
    const Uf = (ff, tf, If) => Math.max(tf, Math.min(If, ff)),
      Jf = ff => Math.min(ff.width, ff.height) / 720,
      rf = ff => Math.max(.15, ff);
    class Tf {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ff, tf) {
        const If = Math.hypot(ff.x, ff.y) >= (ff => Math.max(.3, ff))(tf);
        return this.locked ? (this.locked = If, !1) : If
      }
    }
    const Of = (ff, tf) => {
        const If = Uf(tf.dtMs, 0, 100),
          bf = If / 1e3,
          ef = Jf(tf.viewport) * (tf.cursorSpeedPercent / 100),
          Lf = (0, Xf.j)(tf.stick, rf(tf.moveDeadzone)),
          nf = Math.hypot(Lf.x, Lf.y),
          Ef = ((ff, tf, If) => {
            if (tf < .3) return 0;
            const bf = If / 350;
            return tf >= .85 ? Math.min(1, ff + bf) : Math.max(0, ff - bf)
          })(ff.speedRamp, nf, If);
        let af = ff.x,
          df = ff.y;
        if (nf > 0) {
          const ff = .45 + .55 * Ef,
            If = tf.context.overInteractive ? .45 : 1,
            sf = 1400 * (ff => {
              const tf = Uf(ff, 0, 1);
              return .3 * tf + .7 * tf * tf
            })(nf) * ef * ff * If;
          af += Lf.x / nf * sf * bf, df += Lf.y / nf * sf * bf
        }
        const sf = Math.hypot(tf.dpad.x, tf.dpad.y);
        if (sf > 0) {
          const ff = 500 * ef;
          af += tf.dpad.x / sf * ff * bf, df += tf.dpad.y / sf * ff * bf
        }
        const Df = tf.context.magnetTarget;
        if (Df && nf < .3 && 0 === sf) {
          const ff = ((ff, tf, If, bf, ef) => {
            const Lf = tf.x - ff.x,
              nf = tf.y - ff.y,
              Ef = Math.hypot(Lf, nf);
            if (0 === Ef) return {
              x: 0,
              y: 0
            };
            const af = Math.min(Ef, ef * (1 - bf / .3));
            let df = Lf / Ef * af,
              sf = nf / Ef * af;
            if (bf > 0) {
              const ff = If.x / bf,
                tf = If.y / bf,
                ef = df * ff + sf * tf;
              ef < 0 && (df -= ef * ff, sf -= ef * tf)
            }
            return {
              x: df,
              y: sf
            }
          })({
            x: af,
            y: df
          }, Df, Lf, nf, 120 * Jf(tf.viewport) * bf);
          af += ff.x, df += ff.y
        }
        return {
          x: Uf(af, 0, Math.max(0, tf.viewport.width - 1)),
          y: Uf(df, 0, Math.max(0, tf.viewport.height - 1)),
          speedRamp: Ef
        }
      },
      kf = ff => {
        const tf = (0, Xf.j)(ff, .2);
        return 0 !== tf.x || 0 !== tf.y
      },
      Kf = (ff, tf) => {
        const If = (0, Xf.j)(ff, .2),
          bf = Math.hypot(If.x, If.y);
        if (0 === bf) return {
          x: 0,
          y: 0
        };
        const ef = bf * bf * 1600,
          Lf = Uf(tf, 0, 100) / 1e3;
        return {
          x: If.x / bf * ef * Lf,
          y: If.y / bf * ef * Lf
        }
      },
      lf = (ff, tf) => "y" === tf ? ff.scrollHeight > ff.clientHeight + 1 : ff.scrollWidth > ff.clientWidth + 1,
      Bf = (ff, tf) => {
        if (!lf(ff, tf)) return !1;
        const If = getComputedStyle(ff),
          bf = "y" === tf ? If.overflowY : If.overflowX;
        return "auto" === bf || "scroll" === bf
      },
      Qf = (ff, tf, If) => {
        for (let Lf = ff instanceof HTMLElement ? ff : null !== (bf = null === ff || void 0 === ff ? void 0 : ff.parentElement) && void 0 !== bf ? bf : null; Lf; Lf = Lf.parentElement) {
          var bf;
          if (Bf(Lf, tf)) return Lf;
          if (Lf === If) return null
        }
        if (If) return null;
        const ef = document.scrollingElement;
        return ef instanceof HTMLElement && lf(ef, tf) ? ef : null
      },
      Yf = new WeakMap,
      Af = (ff, tf) => {
        const If = performance.now(),
          bf = Yf.get(ff);
        if (bf && bf.axis === tf && If - bf.atMs < 500 && (!bf.container || bf.container.isConnected)) return bf.container;
        const ef = Sf(ff, tf);
        return Yf.set(ff, {
          axis: tf,
          atMs: If,
          container: ef
        }), ef
      },
      Sf = (ff, tf) => {
        let If = Bf(ff, tf) ? ff : null,
          bf = If ? If.clientWidth * If.clientHeight : 0;
        for (const ef of ff.querySelectorAll("*")) {
          const ff = ef.clientWidth * ef.clientHeight;
          ff > bf && Bf(ef, tf) && (If = ef, bf = ff)
        }
        return If
      },
      Vf = (ff, tf, If) => "y" === tf ? If < 0 ? ff.scrollTop > 0 : ff.scrollTop + ff.clientHeight < ff.scrollHeight - 1 : If < 0 ? ff.scrollLeft > 0 : ff.scrollLeft + ff.clientWidth < ff.scrollWidth - 1,
      jf = (ff, tf, If) => {
        "y" === tf ? ff.scrollBy({
          top: If,
          behavior: "instant"
        }) : ff.scrollBy({
          left: If,
          behavior: "instant"
        })
      },
      Rf = ff => {
        if (!ff || ff === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const tf = ff.getBoundingClientRect(),
          If = Math.max(0, tf.left),
          bf = Math.max(0, tf.top);
        return new DOMRect(If, bf, Math.min(window.innerWidth, tf.right) - If, Math.min(window.innerHeight, tf.bottom) - bf)
      },
      Pf = (ff, tf) => ff.left < tf.right && tf.left < ff.right && ff.top < tf.bottom && tf.top < ff.bottom;
    var yf = If(77),
      mf = If(1293),
      hf = If.n(mf),
      vf = If(1474);
    let Nf = 0,
      Gf = !1;
    class Zf {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ff) {
        this.element = ff, this.shownKey = "", this.gap = null
      }
      show(ff) {
        const tf = this.element;
        if (!tf) return;
        const If = ff ? this.keepOnScreen(tf, ff) : null,
          bf = If ? `${If.left},${If.top},${If.width},${If.height}` : "";
        if (bf === this.shownKey) return;
        const ef = "" === this.shownKey;
        this.shownKey = bf, tf.classList.toggle("Visible", null !== If), If && (tf.classList.toggle("Snap", ef), tf.style.width = `${If.width}px`, tf.style.height = `${If.height}px`, tf.style.transform = `translate(${If.left}px, ${If.top}px)`, ef && (tf.offsetWidth, tf.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ff, tf) {
        var If;
        const bf = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Gf){Gf=!0;const ff=document.createElement("div");ff.setAttribute("aria-hidden","true"),ff.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ff),new ResizeObserver((()=>{Nf++})).observe(ff)}return String(Nf)})()}`;
        (null === (If = this.gap) || void 0 === If ? void 0 : If.key) !== bf && (this.gap = {
          px: parseFloat(getComputedStyle(ff).paddingLeft) || 0,
          key: bf
        });
        const ef = this.gap.px + 2,
          Lf = Math.max(tf.left, ef),
          nf = Math.max(tf.top, ef),
          Ef = Math.min(tf.left + tf.width, window.innerWidth - ef),
          af = Math.min(tf.top + tf.height, window.innerHeight - ef);
        return Ef <= Lf || af <= nf ? tf : {
          left: Lf,
          top: nf,
          width: Ef - Lf,
          height: af - nf
        }
      }
    }
    const xf = ff => {
      let {
        placer: tf,
        className: If
      } = ff;
      const bf = (0, yf.useCallback)((ff => {
        tf.setElement(ff)
      }), [tf]);
      return (0, vf.jsx)("div", {
        ref: bf,
        className: hf()("PadReticle", If),
        "aria-hidden": !0
      })
    };
    var Mf = If(11161);
    const Wf = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const qf = new class {
      constructor() {
        this.state = Wf, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ff) {
        if (tf = this.state, If = ff, (tf.visible || If.visible) && (tf.visible !== If.visible || tf.x !== If.x || tf.y !== If.y || tf.pressed !== If.pressed)) {
          var tf, If;
          this.state = ff;
          for (const tf of this.listeners) tf(ff)
        }
      }
      hide() {
        this.set(Wf)
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    };
    var gf = If(11174);
    const pf = (ff, tf) => {
        let {
          kind: If,
          holding: bf,
          hasPress: ef,
          hasBack: Lf,
          slotHasItem: nf
        } = tf;
        switch (ff) {
          case "primary":
            return "slot" === If ? "slotPrimary" : "recipe" === If || "button" === If ? ef ? "pressPrimary" : "click" : "textField" === If ? "openKeyboard" : null;
          case "secondary":
            return "slot" === If ? "slotSecondary" : "button" !== If && "recipe" !== If || !ef ? null : "pressSecondary";
          case "quickMove":
            return "slot" === If && nf ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === If && nf && !bf ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return bf ? "cancel" : Lf ? "pressBack" : "close"
        }
      },
      Ff = ff => {
        const tf = [];
        if (ff.hotbarPicking) return tf.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), tf.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), tf;
        if (ff.holding) "slot" === ff.kind ? (tf.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), tf.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ff.kind && tf.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), tf.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), tf.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ff.openButtonCloses && tf.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var If;
          "slot" === ff.kind && ff.slotHasItem ? (tf.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), tf.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), tf.push({
            actions: ["inventoryQuickMove"],
            labelKey: ff.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), tf.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), tf.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ff.kind && "recipe" !== ff.kind || !ff.pressHints ? "button" === ff.kind || "recipe" === ff.kind ? tf.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ff.kind && tf.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ff.pressHints.primary && tf.push({
            actions: ["inventoryPrimary"],
            labelKey: ff.pressHints.primary
          }), ff.pressHints.secondary && tf.push({
            actions: ["inventorySecondary"],
            labelKey: ff.pressHints.secondary
          }));
          const bf = null === (If = ff.pressHints) || void 0 === If ? void 0 : If.back;
          bf && tf.push({
            actions: ["inventoryClose"],
            labelKey: bf
          });
          const ef = [];
          ff.openButtonCloses && ef.push("inventory"), bf || ef.push("inventoryClose"), ef.length > 0 && tf.push({
            actions: ef,
            labelKey: "inventoryClose"
          })
        }
        return tf.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ff.hasCategories ? tf.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ff.hasList && tf.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), tf
      };
    var Hf = If(11176),
      ft = If(2884);
    class tt {
      constructor(ff) {
        this.probes = ff, this.byContainer = new Map, this.byParent = new Map
      }
      find(ff, tf) {
        const If = Qf(ff, "y", tf);
        if (!If) return null;
        let bf = this.byContainer.get(If);
        return bf || (this.probes.push({
          element: If,
          rect: Lt(If.getBoundingClientRect())
        }), bf = {
          container: If,
          box: Rf(If),
          group: et(If)
        }, this.byContainer.set(If, bf)), bf
      }
      findForParent(ff, tf) {
        let If = this.byParent.get(ff);
        return void 0 === If && (If = this.find(ff, tf), this.byParent.set(ff, If)), If
      }
    }
    const It = new WeakMap;
    let bt = 0;
    const et = ff => {
        let tf = It.get(ff);
        return tf || (tf = "el:" + bt++, It.set(ff, tf)), tf
      },
      Lt = ff => ({
        left: ff.left,
        top: ff.top,
        width: ff.width,
        height: ff.height
      }),
      nt = ff => ff.width > 0 && ff.height > 0,
      Et = (ff, tf) => nt(ff) && ff.left + ff.width > 0 && ff.top + ff.height > 0 && ff.left < tf.width && ff.top < tf.height,
      dt = (ff, tf, If) => {
        const bf = ff.top + ff.height / 2;
        return Et(ff, tf) && (!If || bf >= If.top && bf <= If.bottom)
      },
      ct = ff => ({
        x: ff.left + ff.width / 2,
        y: ff.top + ff.height / 2
      }),
      st = (ff, tf, If) => ff < 0 ? If >= 0 ? 0 : tf - 1 : ((ff + If) % tf + tf) % tf,
      Dt = ff => "Left" === ff || "Right" === ff,
      zt = (ff, tf, If) => {
        const bf = Dt(If),
          ef = bf ? ff.top : ff.left,
          Lf = bf ? ff.height : ff.width,
          nf = bf ? tf.top : tf.left,
          Ef = bf ? tf.height : tf.width,
          af = Math.max(0, Math.max(nf - (ef + Lf), ef - (nf + Ef)));
        return Lf > 1.5 * Ef ? {
          gap: af,
          offset: Math.max(0, nf - ef) + .1 * Math.max(0, ef - nf)
        } : {
          gap: af,
          offset: Math.abs(nf + Ef / 2 - (ef + Lf / 2))
        }
      },
      ut = (ff, tf, If) => {
        const bf = ((ff, tf, If) => {
          const bf = ct(ff),
            ef = ct(tf),
            Lf = Dt(If) ? Math.min(ff.width, tf.width) / 4 : Math.min(ff.height, tf.height) / 4;
          switch (If) {
            case "Right":
              return ef.x - bf.x >= Lf ? Math.max(0, tf.left - (ff.left + ff.width)) : null;
            case "Left":
              return bf.x - ef.x >= Lf ? Math.max(0, ff.left - (tf.left + tf.width)) : null;
            case "Down":
              return ef.y - bf.y >= Lf ? Math.max(0, tf.top - (ff.top + ff.height)) : null;
            case "Up":
              return bf.y - ef.y >= Lf ? Math.max(0, ff.top - (tf.top + tf.height)) : null
          }
        })(ff, tf, If);
        if (null === bf) return null;
        const ef = zt(ff, tf, If);
        return bf + 3 * ef.gap + .5 * ef.offset
      },
      Xt = (ff, tf) => tf.visible || null !== tf.scrollGroup && tf.scrollGroup === ff.scrollGroup,
      ot = (ff, tf, If, bf) => {
        let ef = null,
          Lf = 1 / 0;
        for (const nf of tf) {
          if (nf.key === ff.key || !Xt(ff, nf) || !bf(nf)) continue;
          const tf = ut(ff.rect, nf.rect, If);
          null !== tf && tf < Lf && (ef = nf, Lf = tf)
        }
        return ef
      },
      Ct = (ff, tf, If) => {
        const bf = ot(ff, tf, If, (() => !0));
        if (!bf || Dt(If) || null === ff.scrollGroup || bf.scrollGroup === ff.scrollGroup) return bf;
        const ef = ot(ff, tf, If, (tf => 0 === zt(ff.rect, tf.rect, If).gap));
        return null !== ef && void 0 !== ef ? ef : bf
      },
      wt = (ff, tf, If) => {
        let bf = null,
          ef = 1 / 0;
        for (const Lf of tf) {
          if (!Lf.visible || If && !If(Lf)) continue;
          const tf = ct(Lf.rect),
            nf = Math.hypot(tf.x - ff.x, tf.y - ff.y);
          nf < ef && (bf = Lf, ef = nf)
        }
        return bf
      },
      Ut = ff => {
        const {
          rect: tf,
          clip: If
        } = ff;
        if (!If) return tf;
        const bf = Math.max(tf.left, If.left),
          ef = Math.max(tf.top, If.top);
        return {
          left: bf,
          top: ef,
          width: Math.min(tf.left + tf.width, If.left + If.width) - bf,
          height: Math.min(tf.top + tf.height, If.top + If.height) - ef
        }
      },
      Jt = (ff, tf) => tf.x >= ff.left && tf.x < ff.left + ff.width && tf.y >= ff.top && tf.y < ff.top + ff.height,
      rt = (ff, tf) => {
        let If = null,
          bf = 1 / 0;
        for (const ef of tf) {
          const tf = Ut(ef);
          (ef.visible || ef.clip) && Jt(tf, ff) && (tf.width * tf.height < bf && (If = ef, bf = tf.width * tf.height))
        }
        return If
      },
      Tt = ff => {
        let tf = null;
        for (const If of ff) {
          if (!If.visible) continue;
          if (!tf) {
            tf = If;
            continue
          }
          const ff = Math.min(tf.rect.height, If.rect.height) / 2,
            bf = If.rect.top - tf.rect.top;
          (bf < -ff || Math.abs(bf) <= ff && If.rect.left < tf.rect.left) && (tf = If)
        }
        return tf
      },
      Ot = (ff, tf, If, bf, ef) => {
        const Lf = ef % tf,
          nf = Math.floor(ef / tf);
        return {
          left: ff.left + Lf * If,
          top: ff.top + nf * bf,
          width: ff.width,
          height: ff.height
        }
      },
      kt = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Kt = ".LazyLoadedItemWrapper",
      lt = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Bt = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Qt = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Yt = ff => ff.hasAttribute("data-inven-idx") ? "slot" : ff.hasAttribute("data-recipe-key") ? "recipe" : ff.hasAttribute("data-craft-ingredient") || (0, ft.u)(ff) ? "info" : (0, Mf.O)(ff) ? "textField" : "button",
      At = (ff, tf) => "slot" === tf ? Number(ff.getAttribute("data-inven-idx")) : null,
      St = ff => ff.matches(Kt) ? ff.querySelector(lt) : ff,
      Vt = ff => {
        var tf, If;
        return {
          element: ff,
          recipe: null !== (tf = ff && (null === (If = St(ff)) || void 0 === If ? void 0 : If.getAttribute("data-recipe-key"))) && void 0 !== tf ? tf : null
        }
      },
      jt = ff => {
        const tf = St(ff);
        if (!tf) return {
          kind: "pending",
          idx: null
        };
        const If = Yt(tf);
        return {
          kind: If,
          idx: At(tf, If)
        }
      },
      Rt = ff => {
        const tf = [];
        for (const [If, bf] of Bt) {
          ff.matches(bf) && tf.push([If, ff]);
          for (const ef of ff.querySelectorAll(bf)) tf.push([If, ef])
        }
        return tf
      },
      Pt = (ff, tf) => {
        for (const [If, bf] of ff)
          if (bf.contains(tf)) return If;
        return "other"
      },
      yt = (ff, tf, If, bf, ef, Lf, nf, Ef) => {
        var af;
        const df = ff.children,
          sf = Lt(df[0].getBoundingClientRect()),
          Df = [{
            element: df[0],
            rect: sf
          }];
        if (Lf.push(Df[0]), 0 === sf.width || 0 === sf.height) return;
        let zf = 1;
        for (; zf < df.length && Math.abs(df[zf].getBoundingClientRect().top - sf.top) < 1;) zf++;
        const uf = ff => {
            const tf = {
              element: df[ff],
              rect: Lt(df[ff].getBoundingClientRect())
            };
            return Lf.push(tf), Df.push(tf), tf.rect
          },
          Xf = zf > 1 ? uf(1).left - sf.left : sf.width,
          of = df.length > zf ? uf(zf).top - sf.top : sf.height,
          Cf = nf.find(ff, tf);
        let wf = null;
        if (Cf) {
          var Uf;
          const {
            container: ff,
            box: tf
          } = Cf;
          wf = null !== (Uf = Ef.get(ff)) && void 0 !== Uf ? Uf : null, wf || (wf = {
            top: ff.scrollTop,
            left: ff.scrollLeft,
            box: tf,
            viewport: bf,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Ef.set(ff, wf)), wf.probes.push(...Df)
        }
        const Jf = ef.length;
        for (let kf = 0; kf < df.length; kf++) {
          var rf, Tf, Of;
          const ff = df[kf],
            tf = Ot(sf, zf, Xf, of, kf),
            Lf = ff.firstElementChild ? ff.querySelector(lt) : null,
            nf = Lf ? Yt(Lf) : "pending";
          ef.push({
            key: et(ff),
            rect: tf,
            panel: If,
            scrollGroup: null !== (rf = null === Cf || void 0 === Cf ? void 0 : Cf.group) && void 0 !== rf ? rf : null,
            visible: dt(tf, bf, null === Cf || void 0 === Cf ? void 0 : Cf.box),
            clip: null !== (Tf = null === Cf || void 0 === Cf ? void 0 : Cf.box) && void 0 !== Tf ? Tf : null,
            element: ff,
            kind: nf,
            idx: Lf ? At(Lf, nf) : null,
            scrollContainer: null !== (Of = null === Cf || void 0 === Cf ? void 0 : Cf.container) && void 0 !== Of ? Of : null
          })
        }
        null === (af = wf) || void 0 === af || af.targets.push(...ef.slice(Jf))
      },
      mt = ff => ff instanceof Element && null !== ff.closest(Kt),
      ht = ff => null !== ff.scrollContainer && mt(ff.element);
    class vt {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ff, tf, If, bf) {
        this.latched = {
          source: ff,
          focusKey: tf,
          sinceMs: If,
          hold: {
            id: ++this.presses,
            holdMs: bf
          }
        }
      }
      update(ff, tf, If) {
        const bf = this.latched;
        return bf ? ff && tf === bf.focusKey ? If - bf.sinceMs < bf.hold.holdMs ? null : (this.latched = null, bf.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ff, tf;
        return null !== (ff = null === (tf = this.latched) || void 0 === tf ? void 0 : tf.hold) && void 0 !== ff ? ff : null
      }
      reset() {
        this.latched = null
      }
    }
    var Nt = If(11178);
    const Gt = {
        kind: "none"
      },
      Zt = ff => ({
        x: ff.clientX,
        y: ff.clientY
      }),
      xt = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class it {
      constructor() {
        this.hovered = Gt, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ff, tf, If, bf, ef) {
        const Lf = null !== tf ? {
            kind: "slot",
            idx: tf
          } : If ? {
            kind: "element",
            element: If
          } : Gt,
          nf = `${ef}|${Math.round(bf.clientX)},${Math.round(bf.clientY)}`,
          Ef = (af = this.hovered, df = Lf, "slot" === af.kind && "slot" === df.kind ? af.idx === df.idx : "element" === af.kind && "element" === df.kind ? af.element === df.element : af.kind === df.kind);
        var af, df;
        if (Ef && nf === this.signature) return;
        const sf = !Ef || ef !== this.holding || "" === this.signature;
        this.signature = nf, this.holding = ef, this.lastPoint = bf;
        const Df = this.hovered;
        if (this.hovered = Lf, "slot" === Lf.kind) return this.leaveElement(Df, null, bf), void(sf ? ff.hover(Lf.idx, bf) : ff.moveTo(bf));
        if (Ef) return void("element" === Lf.kind ? (0, Mf.s)(Lf.element, Lf.element, Zt(bf)) : ff.hover(null, bf));
        ff.hover(null, bf);
        const zf = "element" === Lf.kind ? Lf.element : null;
        "element" === Df.kind ? (0, Mf.s)(Df.element, zf, Zt(bf)) : zf && (0, Mf.s)(null, zf, Zt(bf))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ff) {
        const tf = this.hovered;
        this.hovered = Gt, this.signature = "", "none" !== tf.kind && (this.leaveElement(tf, null, this.lastPoint), ff && "slot" === tf.kind && ff.hover(null, this.lastPoint))
      }
      leaveElement(ff, tf, If) {
        "element" === ff.kind && (0, Mf.s)(ff.element, tf, Zt(If))
      }
    }
    class Mt {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ff, tf) {
        kf(ff) && (this.lastTiltedMs = tf)
      }
      allowsClick(ff) {
        return ff - this.lastTiltedMs > 150
      }
    }
    class Wt {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ff) {
        return 0 !== (0, Xf.j)(ff, .2).y
      }
      step(ff, tf, If) {
        ff !== this.container && (this.container = ff, this.remainder = 0);
        const bf = Kf(tf, If).y;
        if (0 === bf) return this.remainder = 0, !1;
        const ef = this.remainder + bf,
          Lf = Math.trunc(ef);
        if (this.remainder = ef - Lf, 0 === Lf) return !1;
        const nf = ff.scrollTop;
        return ff.scrollTop = nf + Lf, ff.scrollTop !== nf
      }
      current() {
        var ff;
        return null !== (ff = this.container) && void 0 !== ff && ff.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var qt = If(11183);
    const gt = "[data-pad-inventory-default]",
      pt = ".HotBarGameItemsContainer .InvenItem.Selected",
      Ft = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      Ht = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      fI = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      tI = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      II = [...fI, ...tI],
      bI = () => {
        return ff = (0, sf.h)("inventory"), !II.map(sf.h).includes(ff) && !(0, Xf.L)(ff);
        var ff
      },
      eI = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      LI = (ff, tf) => {
        const If = !(null === tf || void 0 === tf || !tf.isHolding());
        return function(ff, tf) {
          const If = ff.find((ff => ff.visible && tf(ff)));
          if (If) return If;
          for (var bf = arguments.length, ef = new Array(bf > 2 ? bf - 2 : 0), Lf = 2; Lf < bf; Lf++) ef[Lf - 2] = arguments[Lf];
          for (const nf of ef) {
            const tf = Tt(ff.filter(nf));
            if (tf) return tf
          }
          return Tt(ff)
        }(ff, (ff => {
          const {
            element: tf
          } = ff;
          return tf.matches(gt) || null !== tf.querySelector(gt) || tf.matches(pt)
        }), (ff => "slot" === ff.kind ? If || null !== ff.idx && !(null === tf || void 0 === tf || !tf.hasItemAt(ff.idx)) : "recipe" === ff.kind || "pending" === ff.kind), (ff => "slot" === ff.kind || "button" === ff.kind))
      };
    class nI {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ff => {
          ff.some((ff => !mt(ff.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ff => {
          this.scrolled(ff.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ff = [],
              tf = [];
            let If = !1;
            const bf = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              ef = new Map,
              Lf = new tt(tf);
            for (const Df of document.querySelectorAll(kt)) {
              const sf = Rt(Df);
              If ||= null !== Df.querySelector(".CreativeCategoryTab");
              for (const If of Df.querySelectorAll(`${Kt}:first-child`)) {
                const nf = If.parentElement;
                yt(nf, Df, Pt(sf, nf), bf, ff, tf, Lf, ef)
              }
              for (const If of Df.querySelectorAll(lt)) {
                var nf, Ef, af, df;
                if (If.closest(Kt) || If.closest("[data-pad-ignore]")) continue;
                const zf = null === (nf = If.parentElement) || void 0 === nf ? void 0 : nf.closest(lt);
                if (zf && Df.contains(zf)) continue;
                const uf = Yt(If),
                  Xf = At(If, uf);
                if (-1 === Xf) continue;
                const of = Lt(If.getBoundingClientRect());
                tf.push({
                  element: If,
                  rect: of
                });
                const Cf = Lf.findForParent(If.parentElement, Df),
                  wf = Cf && !ef.has(Cf.container) ? Cf : null;
                (wf ? nt(of) : Et(of, bf)) && ff.push({
                  key: et(If),
                  rect: of,
                  panel: Pt(sf, If),
                  scrollGroup: null !== (Ef = null === wf || void 0 === wf ? void 0 : wf.group) && void 0 !== Ef ? Ef : null,
                  visible: dt(of, bf, null === wf || void 0 === wf ? void 0 : wf.box),
                  clip: null !== (af = null === wf || void 0 === wf ? void 0 : wf.box) && void 0 !== af ? af : null,
                  element: If,
                  kind: uf,
                  idx: Xf,
                  scrollContainer: null !== (df = null === wf || void 0 === wf ? void 0 : wf.container) && void 0 !== df ? df : null
                })
              }
            }
            for (const [Df, zf] of ef) zf.holdsOthers = tf.some((ff => ff.element !== Df && Df.contains(ff.element) && !ff.element.closest(Kt)));
            const sf = new Map;
            for (const Df of ff) sf.set(Df.element, Df);
            return {
              targets: ff,
              byElement: sf,
              hasCategories: If,
              probes: tf,
              scrollers: ef
            }
          })(), this.observer.disconnect();
          for (const ff of document.querySelectorAll(kt)) this.observer.observe(ff, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ff) {
        !this.set || ff instanceof Element && ((ff, tf) => {
          const If = ff.scrollers.get(tf);
          if (!If || If.holdsOthers || tf.scrollLeft !== If.left) return !1;
          const bf = tf.scrollTop - If.top;
          if (0 === bf) return !0;
          If.top = tf.scrollTop;
          for (const ef of If.probes) ef.rect.top -= bf;
          for (const ef of If.targets) ef.rect.top -= bf, ef.visible = dt(ef.rect, If.viewport, If.box);
          return !0
        })(this.set, ff) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ff => {
          return tf = ff.rect, If = ff.element.getBoundingClientRect(), !(tf.left === If.left && tf.top === If.top && tf.width === If.width && tf.height === If.height);
          var tf, If
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const EI = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Xf.F.map((ff => [ff, (0, of.c)(Xf.H)]))), this.stickRepeat = new Xf.b((0, of.c)(Xf.kb)), this.pageUpTimer = (0, of.c)(Xf.fb), this.pageDownTimer = (0, of.c)(Xf.fb), this.stickGate = new Tf, this.pointer = null, this.activePress = null, this.dropLatch = new vt, this.scroller = new Wt, this.scrollStickClick = new Mt, this.hover = new it, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Zf, this.targets = new nI, this.hasCategories = !1, this.wasShowing = !1, this.state = Nt.e, this.isActive = () => (0, Hf.j)(), this.isShowing = () => "inventory" === Df.c.getActiveConsumerName() && (0, uf.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Hf.g)()), (0, Hf.j)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ff;
            this.reopenSlotIdx = null !== (ff = this.focused ? jt(this.focused).idx : null) && void 0 !== ff ? ff : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Hf.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ff => {
            (0, Ef.unstable_batchedUpdates)((() => {
              this.frame(ff)
            }))
          }, this.shouldBlockRealPointer = ff => ff.isTrusted && !(0, wf.p)(ff) && this.isShowing(), this.noteRealPointer = ff => {
            ff instanceof MouseEvent && ff.isTrusted && !(0, wf.p)(ff) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ff.clientX, this.lastRealPointer.y = ff.clientY)
          }, this.wakePressActs = ff => {
            var tf;
            return ff === (0, sf.h)("inventoryClose") ? !(null !== (tf = (0, Hf.g)()) && void 0 !== tf && tf.isHolding()) : !(ff !== (0, sf.h)("inventory") || !bI()) || ((0, Xf.L)(ff) ? this.isNavButton(ff) : tI.some((tf => (0, sf.h)(tf) === ff)))
          }
        }
        frame(ff) {
          var tf, If, bf, ef, Lf;
          const nf = (0, Hf.g)();
          if (!(0, uf.j)()) return void(this.wasShowing && (this.endInteraction(nf), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ff.wokeDevice && this.focusWakePointer(!(null === nf || void 0 === nf || !nf.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, zf.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const Ef = performance.now();
          this.handleNavigation(ff, Ef), this.handlePanels(ff), this.handlePaging(ff, Ef), this.handleScroll(ff), this.handleButtons(ff, Ef, nf), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const af = this.ensureFocus(),
            df = this.focusContext(nf);
          this.ring.show(af);
          const Df = "slot" === df.kind ? df.idx : null,
            Xf = null !== (tf = null === (If = df.actionElement) || void 0 === If ? void 0 : If.querySelector(".DoCraftItem")) && void 0 !== tf ? tf : df.actionElement;
          this.pointer ? (this.hover.sync(nf, Df, Xf, ((ff, tf) => {
            const If = tf ? xt() : 0;
            return {
              clientX: ff.x - If,
              clientY: ff.y - If
            }
          })(this.pointer, df.holding), df.holding), qf.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ff.isHeld((0, sf.h)("inventoryPrimary"))
          })) : af && this.focused && this.hover.sync(nf, Df, Xf, ((ff, tf) => {
            if (!tf) return {
              clientX: ff.left + ff.width - 10,
              clientY: ff.top + ff.height / 2 - 10
            };
            const If = xt();
            return {
              clientX: ff.left + ff.width / 2 - If,
              clientY: ff.top + ff.height / 2 - If
            }
          })(af, df.holding), df.holding), this.publishState({
            showing: !0,
            kind: df.kind,
            holding: df.holding,
            slotHasItem: df.slotHasItem,
            pressHints: null !== (bf = null === (ef = df.press) || void 0 === ef ? void 0 : ef.hints) && void 0 !== bf ? bf : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && ht(this.focusTarget),
            openButtonCloses: bI(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === df.kind && !(null === (Lf = df.actionElement) || void 0 === Lf || !Lf.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ff) {
          var tf;
          const If = (0, uf.e)();
          if (!If) return;
          this.targets.revalidate();
          const bf = this.getTargets().targets;
          this.setFocus(null !== (tf = rt(If, bf)) && void 0 !== tf ? tf : ff ? wt(If, bf, (ff => {
            let {
              rect: tf
            } = ff;
            const bf = Math.max(tf.left - If.x, 0, If.x - (tf.left + tf.width)),
              ef = Math.max(tf.top - If.y, 0, If.y - (tf.top + tf.height));
            return Math.hypot(bf, ef) <= Math.min(tf.width, tf.height) / 2
          })) : null, !1), "cursor" === (0, zf.g)().inventoryNavigation && (this.pointer = {
            x: If.x,
            y: If.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ff = this.lastRealPointer;
          if (!ff || "keyboardMouse" !== af.c.get("activeInputDevice")) return;
          const tf = document.elementFromPoint(ff.x, ff.y);
          tf && (0, Mf.s)(null, tf, ff)
        }
        endInteraction(ff) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const tf of this.dpadTimers.values()) tf.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ff), this.ring.hide(), this.releasePointer(), this.publishState(Nt.e)
        }
        getTargets() {
          const ff = this.targets.get();
          return this.hasCategories = ff.hasCategories, ff
        }
        currentTarget() {
          var ff;
          return this.focused && null !== (ff = this.getTargets().byElement.get(this.focused)) && void 0 !== ff ? ff : null
        }
        readFocusRect() {
          const ff = this.focused;
          if (null === ff || void 0 === ff || !ff.isConnected || !ff.closest(kt)) return null;
          const tf = ff.getBoundingClientRect();
          return tf.width > 0 && tf.height > 0 ? {
            left: tf.left,
            top: tf.top,
            width: tf.width,
            height: tf.height
          } : null
        }
        ensureFocus() {
          const ff = this.readFocusRect();
          if (ff || this.pointer) return ff;
          const {
            targets: tf,
            byElement: If
          } = this.getTargets();
          let bf = null,
            ef = !1;
          if (this.lastRect) bf = wt(ct(this.lastRect), tf);
          else {
            var Lf, nf;
            const ff = ((ff, tf) => {
                const If = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return If ? LI(ff.filter((ff => If.contains(ff.element))), tf) : null
              })(tf, (0, Hf.g)()),
              Ef = tf.find((ff => null !== ff.idx && ff.idx === this.reopenSlotIdx)),
              af = document.querySelector(pt);
            ef = null !== ff || void 0 !== Ef, bf = null !== (Lf = null !== (nf = null !== ff && void 0 !== ff ? ff : Ef) && void 0 !== nf ? nf : af && If.get(af)) && void 0 !== Lf ? Lf : Tt(tf)
          }
          return this.setFocus(bf, ef), this.lastRect
        }
        setFocus(ff) {
          let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ff && (this.focused = ff.element, this.focusTarget = ff, this.panelMemory.set(ff.panel, ff.element), tf && ff.scrollContainer && ((ff, tf) => {
            const If = ff.getBoundingClientRect(),
              bf = Rf(tf),
              ef = tf.scrollTop;
            return If.top < bf.top ? tf.scrollTop -= bf.top - If.top : If.bottom > bf.bottom && (tf.scrollTop += If.bottom - bf.bottom), tf.scrollTop !== ef
          })(ff.element, ff.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, zf.g)().inventoryNavigation) {
              if (this.lastRect) {
                const ff = ct(this.lastRect);
                this.pointer = {
                  x: ff.x,
                  y: ff.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ff = this.lastRect ? ct(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ff.x,
            y: ff.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, qf.hide()
        }
        hoverAtPointer() {
          var ff;
          const tf = rt(this.pointer, this.getTargets().targets);
          this.focusTarget = tf, (null === tf || void 0 === tf ? void 0 : tf.element) !== this.focused && (this.focused = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.element) && void 0 !== ff ? ff : null, tf && (this.panelMemory.set(tf.panel, tf.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ff, tf) {
          const If = this.focusTarget,
            bf = If && (0, zf.g)().cursorMagnetism ? ct(Ut(If)) : null;
          this.pointer = Of(this.pointer, {
            stick: ff.leftStick,
            moveDeadzone: (0, zf.g)().moveDeadzone,
            dpad: tf,
            dtMs: ff.dtMs,
            cursorSpeedPercent: (0, zf.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: bf
            }
          })
        }
        move(ff) {
          this.targets.revalidate();
          const tf = this.currentTarget();
          tf && this.setFocus(Ct(tf, this.getTargets().targets, ff))
        }
        step(ff) {
          const tf = this.pointer;
          if (tf && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ff, tf, If) => {
            var bf;
            const ef = {
              key: "",
              rect: {
                left: ff.x,
                top: ff.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (bf = Ct(ef, tf, If)) && void 0 !== bf ? bf : wt(ff, tf)
          })(tf, this.getTargets().targets, ff));
          this.move(ff)
        }
        isNavButton(ff) {
          return !fI.some((tf => (0, sf.h)(tf) === ff)) && !(ff === (0, sf.h)("inventory") && bI())
        }
        handleNavigation(ff, tf) {
          const If = (0, zf.g)().inventoryNavigation,
            bf = {
              x: 0,
              y: 0
            };
          let ef = null;
          for (const af of Xf.F) {
            const Lf = this.isNavButton(af) && ff.isHeld(af);
            Lf && (bf.x += Ft[af].x, bf.y += Ft[af].y), this.dpadTimers.get(af).update(Lf, tf) && "cursor" !== If && (ef ??= af)
          }
          const Lf = this.stickGate.update(ff.leftStick, (0, zf.g)().moveDeadzone);
          if (ef && (this.step(ef), this.stickGate.lock()), "slot" !== If) {
            const tf = ((ff, tf, If, bf) => "hybrid" !== ff ? "cursor" === ff : !bf && (tf || If))(If, null !== this.pointer, Lf, null !== ef);
            return tf && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ff, "cursor" === If ? bf : {
              x: 0,
              y: 0
            }))
          }
          const nf = (0, Xf.j)(ff.leftStick, (0, zf.g)().moveDeadzone),
            Ef = this.stickRepeat.update(Lf ? (0, Xf.ob)(nf) : null, tf);
          Ef && this.move(Ef)
        }
        applyCategoryPlace() {
          const ff = this.placeAfterCategory;
          if (!ff) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const tf = wt(ct(ff.rect), this.getTargets().targets, (tf => tf.scrollGroup === ff.scrollGroup));
          this.setFocus(tf, !1)
        }
        applyFocusRequest() {
          const ff = (0, Hf.t)();
          ff && (this.targets.invalidate(), this.setFocus((0, Hf.d)(this.getTargets().targets, ff)))
        }
        handlePanels(ff) {
          var tf, If, bf;
          const ef = ff.wasPressed((0, sf.h)("inventoryPanelPrevious")),
            Lf = ff.wasPressed((0, sf.h)("inventoryPanelNext"));
          if (!ef && !Lf) return;
          const {
            targets: nf
          } = this.getTargets(), Ef = (af = ((ff, tf) => {
            const If = [];
            for (const ef of ff) ef.visible && !If.includes(ef.panel) && If.push(ef.panel);
            const bf = ff => {
              const bf = tf.indexOf(ff);
              return -1 === bf ? tf.length + If.indexOf(ff) : bf
            };
            return If.sort(((ff, tf) => bf(ff) - bf(tf)))
          })(nf, Qt), df = null !== (tf = null === (If = this.focusTarget) || void 0 === If ? void 0 : If.panel) && void 0 !== tf ? tf : null, Df = Lf ? 1 : -1, 0 === af.length ? null : af[st(null === df ? -1 : af.indexOf(df), af.length, Df)]);
          var af, df, Df;
          if (null === Ef) return;
          const zf = this.panelMemory.get(Ef),
            uf = nf.filter((ff => ff.panel === Ef)),
            Xf = null !== (bf = uf.find((ff => ff.element === zf && ff.visible))) && void 0 !== bf ? bf : LI(uf, (0, Hf.g)());
          this.setFocus(Xf)
        }
        handlePaging(ff, tf) {
          const If = (0, sf.h)("menuPageUp"),
            bf = (0, sf.h)("menuPageDown"),
            ef = this.pageUpTimer.update(ff.isHeld(If), tf),
            Lf = this.pageDownTimer.update(ff.isHeld(bf), tf);
          if (!ef && !Lf) return;
          const nf = Lf ? 1 : -1;
          if (!ff.wasPressed(Lf ? bf : If) && this.hasCategories) return;
          if ((ff => {
              const tf = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === tf.length) return !1;
              const If = tf.findIndex((ff => ff.classList.contains("Selected"))),
                bf = tf[st(If, tf.length, ff)];
              return (0, Mf.r)(bf, (0, Mf.B)(bf)), !0
            })(nf)) {
            var Ef, af;
            this.targets.invalidate();
            const ff = null !== (Ef = null === (af = this.focusTarget) || void 0 === af ? void 0 : af.scrollGroup) && void 0 !== Ef ? Ef : null,
              tf = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ff && tf && !this.pointer ? {
              rect: tf,
              scrollGroup: ff
            } : null)
          }
          const {
            targets: df
          } = this.getTargets(), Df = this.currentTarget(), zf = Df && ht(Df) ? Df : df.find((ff => ht(ff) && ff.visible));
          if (!zf) return;
          const uf = ((ff, tf, If, bf) => {
            if (null === ff.scrollGroup) return null;
            const ef = ct(ff.rect),
              Lf = ef.x,
              nf = ef.y + ("Down" === If ? bf : -bf);
            let Ef = null,
              af = 1 / 0;
            for (const df of tf) {
              if (df.scrollGroup !== ff.scrollGroup || df.key === ff.key) continue;
              const tf = ct(df.rect);
              if ("Down" === If ? tf.y <= ef.y : tf.y >= ef.y) continue;
              const bf = Math.hypot(tf.x - Lf, tf.y - nf);
              bf < af && (Ef = df, af = bf)
            }
            return Ef
          })(zf, df, nf > 0 ? "Down" : "Up", zf.scrollContainer.clientHeight);
          this.setFocus(null !== uf && void 0 !== uf ? uf : zf)
        }
        handleScroll(ff) {
          var tf, If, bf, ef, Lf, nf;
          if (!this.scroller.isScrolling(ff.rightStick)) return void this.scroller.reset();
          const {
            targets: Ef
          } = this.getTargets(), af = this.pointer, df = !af && this.focusTarget && ht(this.focusTarget) ? this.focusTarget.scrollContainer : null, sf = af && (null === (tf = Ef.find((ff => ff.clip && Jt(ff.clip, af)))) || void 0 === tf ? void 0 : tf.scrollContainer), Df = null !== (If = null !== (bf = null !== (ef = this.scroller.current()) && void 0 !== ef ? ef : sf) && void 0 !== bf ? bf : df) && void 0 !== If ? If : null === (Lf = Ef.find(ht)) || void 0 === Lf ? void 0 : Lf.scrollContainer;
          if (!Df || !this.scroller.step(Df, ff.rightStick, ff.dtMs)) return;
          this.targets.scrolled(Df);
          const zf = af || (null === (nf = this.focusTarget) || void 0 === nf ? void 0 : nf.scrollContainer) !== Df ? null : this.readFocusRect();
          if (!zf) return;
          const uf = Rf(Df),
            Xf = ct(zf);
          if (Xf.y < uf.top || Xf.y > uf.bottom) {
            const ff = this.focusTarget.scrollGroup,
              tf = wt(Xf, this.getTargets().targets, (tf => tf.scrollGroup === ff));
            this.setFocus(tf, !1)
          }
        }
        focusContext(ff) {
          const {
            kind: tf,
            idx: If
          } = this.focused ? jt(this.focused) : {
            kind: null,
            idx: null
          }, bf = this.focused ? St(this.focused) : null, ef = bf ? (0, qt.c)(bf) : null;
          return {
            kind: tf,
            idx: If,
            actionElement: bf,
            press: ef,
            hasPress: null !== ef,
            hasBack: !(null === ef || void 0 === ef || !ef.back),
            holding: ff.isHolding(),
            slotHasItem: null !== If && ff.hasItemAt(If)
          }
        }
        handleButtons(ff, tf, If) {
          var bf, ef;
          if (!this.activePress || ff.isHeld(this.activePress.button) && (bf = this.activePress.target, ef = this.focused, null !== bf.recipe ? Vt(ef).recipe === bf.recipe : ef === bf.element) || this.releasePress(), this.scrollStickClick.update(ff.rightStick, tf), !this.handleHotbarPick(ff, If)) {
            for (const [bf, ef] of Ht) {
              const Lf = (0, sf.h)(ef);
              if (!ff.wasPressed(Lf) || "openButton" === bf && !bI()) continue;
              if ("RS" === Lf && !this.scrollStickClick.allowsClick(tf)) continue;
              const nf = this.focusContext(If),
                Ef = pf(bf, nf);
              Ef && this.runIntent(Ef, nf, Lf, If)
            }
            this.handleDrop(ff, tf, If)
          }
        }
        handleHotbarPick(ff, tf) {
          const If = this.hotbarPick;
          if (!If) return !1;
          const bf = ff.wasPressed((0, sf.h)("inventoryPrimary")) || ff.wasPressed((0, sf.h)("inventoryHotbarSwap"));
          if (!bf && !ff.wasPressed((0, sf.h)("inventoryClose")) && !tf.isHolding()) return !(ff.wasPressed((0, sf.h)("inventory")) && bI());
          const ef = this.focusTarget;
          bf && "hotbar" === (null === ef || void 0 === ef ? void 0 : ef.panel) && null !== ef.idx && ef.idx !== If.idx && (tf.swapWithHotbar(ef.idx, If.idx), this.afterAction()), this.hotbarPick = null;
          const Lf = If.element.isConnected ? this.getTargets().byElement.get(If.element) : void 0;
          return Lf && this.setFocus(Lf), !0
        }
        startHotbarPick(ff) {
          var tf;
          const {
            targets: If,
            byElement: bf
          } = this.getTargets(), ef = document.querySelector(pt), Lf = null !== (tf = ef && bf.get(ef)) && void 0 !== tf ? tf : If.find((ff => "hotbar" === ff.panel));
          Lf && this.focused && (this.hotbarPick = {
            idx: ff,
            element: this.focused
          }, this.setFocus(Lf))
        }
        focusKey() {
          return this.focused ? et(this.focused) : null
        }
        handleDrop(ff, tf, If) {
          const bf = (0, sf.h)("inventoryDrop");
          if (ff.wasPressed(bf)) {
            const ff = (ef = this.focusContext(If)).holding ? {
              kind: "held"
            } : "slot" === ef.kind && ef.slotHasItem && null !== ef.idx ? {
              kind: "slot",
              idx: ef.idx
            } : null;
            return void(ff && (this.dropFrom(ff, !1, If), this.dropLatch.press(ff, this.focusKey(), tf, Cf.b[(0, zf.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var ef;
          const Lf = this.dropLatch.update(ff.isHeld(bf), this.focusKey(), tf);
          Lf && ((ff, tf, If) => "held" === ff.kind ? tf : !tf && If(ff.idx))(Lf, If.isHolding(), If.hasItemAt) && (this.dropFrom(Lf, !0, If), this.afterAction())
        }
        dropFrom(ff, tf, If) {
          "held" === ff.kind ? If.dropHeld(tf, this.slotPoint()) : If.dropSlot(ff.idx, tf)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ff => {
            const tf = ct(ff);
            return {
              clientX: tf.x,
              clientY: tf.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ff, tf, If, bf) {
          const ef = tf.idx,
            Lf = tf.actionElement;
          switch (Lf && eI.has(ff) && (0, wf.w)(Lf), ff) {
            case "slotPrimary":
              bf.primary(ef, this.slotPoint());
              break;
            case "slotSecondary":
              bf.secondary(ef, this.slotPoint());
              break;
            case "slotQuickMove":
              bf.quickMove(ef, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(ef);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(tf.press, "pressPrimary" === ff ? "primary" : "secondary", If);
              break;
            case "click":
              (0, Mf.r)(Lf, (0, Mf.B)(Lf));
              break;
            case "openKeyboard":
              (0, Mf.O)(Lf) && (0, Mf.K)(Lf);
              break;
            case "pressBack":
              tf.press.back();
              break;
            case "cancel":
              bf.cancel();
              break;
            case "close":
              return this.releasePress(), void bf.close()
          }
          this.afterAction()
        }
        startPress(ff, tf, If) {
          this.releasePress(), ff.press(tf) && (this.activePress = {
            handlers: ff,
            button: If,
            target: Vt(this.focused)
          })
        }
        releasePress() {
          var ff, tf, If;
          null === (ff = this.activePress) || void 0 === ff || null === (tf = (If = ff.handlers).release) || void 0 === tf || tf.call(If), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ff) {
          ((ff, tf) => {
            var If, bf, ef, Lf, nf, Ef;
            return ff.showing === tf.showing && ff.kind === tf.kind && ff.holding === tf.holding && ff.slotHasItem === tf.slotHasItem && (null === (If = ff.pressHints) || void 0 === If ? void 0 : If.primary) === (null === (bf = tf.pressHints) || void 0 === bf ? void 0 : bf.primary) && (null === (ef = ff.pressHints) || void 0 === ef ? void 0 : ef.secondary) === (null === (Lf = tf.pressHints) || void 0 === Lf ? void 0 : Lf.secondary) && (null === (nf = ff.pressHints) || void 0 === nf ? void 0 : nf.back) === (null === (Ef = tf.pressHints) || void 0 === Ef ? void 0 : Ef.back) && ff.hasCategories === tf.hasCategories && ff.hasList === tf.hasList && ff.openButtonCloses === tf.openButtonCloses && ff.steppingSlots === tf.steppingSlots && ff.hotbarPicking === tf.hotbarPicking && ff.quickMoveToHotbar === tf.quickMoveToHotbar && ff.dropStackHold === tf.dropStackHold
          })(ff, this.state) || (this.state = ff, df.f.Os(Nt.g, ff))
        }
      },
      aI = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var dI = If(11190),
      cI = If(440),
      sI = If(1975),
      DI = If(10676);
    const zI = "[data-pad-secondary]",
      uI = ff => ff instanceof HTMLElement && (0, ft.n)(ff) && !(0, ft.u)(ff),
      XI = ff => {
        const tf = ff.querySelector(zI);
        if (tf && uI(tf)) return tf;
        for (const ef of null !== (If = null === (bf = ff.parentElement) || void 0 === bf ? void 0 : bf.children) && void 0 !== If ? If : []) {
          var If, bf;
          if (ef !== ff && ef.matches(zI) && uI(ef)) return ef
        }
        return null
      },
      oI = (ff, tf, If, bf) => Math.max(0, Math.max(ff, If) - Math.min(tf, bf)),
      CI = (ff, tf, If, bf) => Math.max(0, Math.min(tf, bf) - Math.max(ff, If)),
      wI = (ff, tf, If) => {
        const bf = (ff.left + ff.right) / 2,
          ef = (ff.top + ff.bottom) / 2,
          Lf = (tf.left + tf.right) / 2,
          nf = (tf.top + tf.bottom) / 2;
        if ("Left" === If || "Right" === If) {
          const Ef = "Right" === If ? 1 : -1;
          return {
            forwardGap: "Right" === If ? tf.left - ff.right : ff.left - tf.right,
            centreForward: (Lf - bf) * Ef,
            sidewaysGap: oI(ff.top, ff.bottom, tf.top, tf.bottom),
            sidewaysOverlap: CI(ff.top, ff.bottom, tf.top, tf.bottom),
            centreSideways: Math.abs(nf - ef),
            startSideways: Math.abs(tf.top - ff.top),
            fromSidewaysSize: ff.bottom - ff.top,
            toSidewaysSize: tf.bottom - tf.top,
            toLength: tf.right - tf.left
          }
        }
        const Ef = "Down" === If ? 1 : -1;
        return {
          forwardGap: "Down" === If ? tf.top - ff.bottom : ff.top - tf.bottom,
          centreForward: (nf - ef) * Ef,
          sidewaysGap: oI(ff.left, ff.right, tf.left, tf.right),
          sidewaysOverlap: CI(ff.left, ff.right, tf.left, tf.right),
          centreSideways: Math.abs(Lf - bf),
          startSideways: Math.abs(tf.left - ff.left),
          fromSidewaysSize: ff.right - ff.left,
          toSidewaysSize: tf.right - tf.left,
          toLength: tf.bottom - tf.top
        }
      },
      UI = ff => ff.centreForward > .5 && ff.forwardGap >= -ff.toLength / 2,
      JI = ff => {
        const tf = ff.sidewaysOverlap > 0 ? 0 : 2 * ff.fromSidewaysSize,
          If = ff.fromSidewaysSize > 1.5 * ff.toSidewaysSize ? ff.startSideways : ff.centreSideways;
        return Math.max(0, ff.forwardGap) + 3 * ff.sidewaysGap + tf + .1 * If
      },
      rI = (ff, tf) => CI(ff.top, ff.bottom, tf.top, tf.bottom) > 0 || tf.bottom - tf.top > tf.right - tf.left,
      TI = (ff, tf, If, bf, ef, Lf) => {
        const nf = ef ? kI(ff, tf, If, ef) : new Set,
          Ef = lI(ff, tf, If, nf);
        return Ef < 0 && nf.size > 0 && Lf ? OI(ff, tf, If, Lf) : bf && Ef >= 0 ? KI(ff, tf, If, bf, Ef, nf) : Ef
      },
      OI = (ff, tf, If, bf) => {
        const ef = new Set,
          Lf = lI(ff, tf, "Up", ef) >= 0,
          nf = lI(ff, tf, "Down", ef) >= 0,
          Ef = new Set;
        return tf.forEach(((tf, If) => {
          const ef = tf.top + tf.bottom < ff.top + ff.bottom;
          bf[If] && !(ef ? Lf : nf) || Ef.add(If)
        })), lI(ff, tf, If, Ef)
      },
      kI = (ff, tf, If, bf) => {
        const ef = new Set;
        return "Left" !== If && "Right" !== If || tf.forEach(((tf, If) => {
          bf[If] && CI(ff.top, ff.bottom, tf.top, tf.bottom) <= 0 && ef.add(If)
        })), ef
      },
      KI = (ff, tf, If, bf, ef, Lf) => {
        const nf = wI(ff, tf[ef], If).forwardGap;
        let Ef = ef,
          af = bf[ef],
          df = 1 / 0;
        return tf.forEach(((tf, sf) => {
          const Df = bf[sf];
          if (Lf.has(sf) || Df < af || Df === af && Ef === ef) return;
          const zf = wI(ff, tf, If);
          if (!UI(zf) || zf.forwardGap < 0 || zf.forwardGap >= nf) return;
          const uf = JI(zf);
          (Df > af || uf < df) && (Ef = sf, af = Df, df = uf)
        })), Ef
      },
      lI = (ff, tf, If, bf) => {
        let ef = -1,
          Lf = 1 / 0;
        if (tf.forEach(((tf, nf) => {
            const Ef = ((ff, tf, If) => {
              const bf = wI(ff, tf, If);
              if (!UI(bf)) return null;
              const ef = Math.max(0, bf.forwardGap);
              return bf.sidewaysOverlap <= 0 && bf.sidewaysGap > 2 * (ef + 1) ? null : JI(bf)
            })(ff, tf, If);
            null !== Ef && Ef < Lf && !bf.has(nf) && (Lf = Ef, ef = nf)
          })), ef < 0) return -1;
        const nf = tf[ef],
          Ef = wI(ff, nf, If).forwardGap;
        let af = Ef,
          df = ef;
        return tf.forEach(((tf, Lf) => {
          if (Lf === ef || bf.has(Lf) || !((ff, tf, If) => {
              const bf = "Left" === If || "Right" === If,
                ef = bf ? CI(ff.top, ff.bottom, tf.top, tf.bottom) : CI(ff.left, ff.right, tf.left, tf.right),
                Lf = bf ? Math.min(ff.bottom - ff.top, tf.bottom - tf.top) : Math.min(ff.right - ff.left, tf.right - tf.left);
              return ef > 0 && ef >= Lf / 2
            })(tf, nf, If)) return;
          const sf = wI(ff, tf, If);
          UI(sf) && sf.forwardGap + sf.toLength <= Ef + 1 && sf.forwardGap < af && (af = sf.forwardGap, df = Lf)
        })), df
      },
      BI = (ff, tf) => {
        let If = -1,
          bf = 1 / 0;
        return tf.forEach(((tf, ef) => {
          const Lf = Math.max(tf.left - ff.x, 0, ff.x - tf.right),
            nf = Math.max(tf.top - ff.y, 0, ff.y - tf.bottom),
            Ef = Math.hypot(Lf, nf);
          Ef < bf && (bf = Ef, If = ef)
        })), If
      },
      QI = (ff, tf) => {
        const If = Math.min(ff.bottom - ff.top, tf.bottom - tf.top) / 2;
        return Math.abs(ff.top - tf.top) > If ? ff.top - tf.top : ff.left - tf.left
      },
      YI = ff => {
        let tf = -1;
        for (let If = 0; If < ff.length; If++)(tf < 0 || QI(ff[If], ff[tf]) < 0) && (tf = If);
        return tf
      };
    var AI = If(2069),
      SI = If(11197),
      VI = If(11206);
    const jI = ff => {
        if ("death" !== ff || "inGame" !== af.c.get("gameState") || "off" === (0, zf.g)().quickChat || null === (0, AI.b)()) return !1;
        const tf = (0, sf.h)("chat");
        return tf !== (0, sf.h)("menuConfirm") && tf !== (0, sf.h)("menuBack")
      },
      RI = new SI.d;
    var PI = If(5966),
      yI = If(11211),
      mI = If(11214);
    const hI = ff => {
        let tf = null;
        for (const If of ff.querySelectorAll("[data-pad-tabs]"))(0, ft.n)(If) && (!tf || Number(If.dataset.padTabs) < Number(tf.dataset.padTabs)) && (tf = If);
        return tf
      },
      vI = (ff, tf, If, bf) => {
        ff.focusWhenFound((() => {
          const ef = ff.pickInitial(tf);
          if (ef && !If.has(ef) && (null === bf || void 0 === bf || !bf.contains(ef))) return ef;
          const Lf = ((ff, tf) => {
              const If = tf => ff.getEnabledCandidates(tf).filter((ff => !ff.closest("[data-pad-tabs]")));
              for (const bf of (0, ft.h)(tf)) {
                const ff = If(bf);
                if (ff.length > 0) return ff
              }
              return If(tf)
            })(ff, tf).filter((ff => !If.has(ff))),
            nf = YI(Lf.map((ff => ff.getBoundingClientRect())));
          return nf >= 0 ? Lf[nf] : null
        }), 3e3)
      },
      NI = (ff, tf, If, bf) => {
        var ef;
        const Lf = ((ff, tf) => {
          if (0 === ff.length) return null;
          const If = ff.findIndex((ff => "true" === ff.dataset.padSelected));
          return If < 0 ? tf > 0 ? ff[0] : ff[ff.length - 1] : ff[(If + tf + ff.length) % ff.length]
        })([...If.querySelectorAll("[data-pad-tab]")].filter((ff => (0, ft.n)(ff) && !(0, ft.u)(ff))), bf);
        if (!Lf) return;
        const nf = null !== (ef = null === ff || void 0 === ff ? void 0 : ff.getFocused()) && void 0 !== ef ? ef : null,
          Ef = !(null === nf || void 0 === nf || !nf.isConnected) && If.contains(nf),
          af = ff && !Ef ? new Set(ff.getEnabledCandidates(tf)) : null;
        (0, Mf.b)(Lf), ff && (af ? vI(ff, tf, af, If) : ff.setFocus(Lf, {
          byUser: !0
        }))
      },
      GI = ff => {
        var tf;
        const If = Rf(null !== (tf = Qf(ff, "x")) && void 0 !== tf ? tf : ff),
          bf = (0, ft.e)(ff).filter((ff => !(0, ft.u)(ff))),
          ef = bf.filter((ff => Pf(ff.getBoundingClientRect(), If)));
        return (ef.length > 0 ? ef : bf).sort(((ff, tf) => QI(ff.getBoundingClientRect(), tf.getBoundingClientRect())))
      },
      ZI = (ff, tf, If) => {
        const bf = [...tf.querySelectorAll("[data-pad-row]")].filter(ft.n),
          ef = ff.getFocused(),
          Lf = ef ? bf.findIndex((ff => ff.contains(ef))) : -1;
        let nf = 0,
          Ef = If > 0 ? 0 : bf.length - 1;
        if (Lf >= 0 && ef) nf = Math.max(0, GI(bf[Lf]).indexOf(ef)), Ef = Lf + If;
        else if (ef) {
          const ff = ef.getBoundingClientRect(),
            tf = bf.map((tf => {
              const bf = tf.getBoundingClientRect();
              return If > 0 ? bf.top >= ff.top : bf.bottom <= ff.bottom
            }));
          Ef = If > 0 ? tf.indexOf(!0) : tf.lastIndexOf(!0)
        }
        for (let af = Ef; af >= 0 && af < bf.length; af += If) {
          const tf = GI(bf[af]);
          if (tf.length > 0) return void ff.setFocus(tf[Math.min(nf, tf.length - 1)], {
            byUser: !0
          })
        }
      },
      xI = (ff, tf, If) => {
        var bf, ef;
        const Lf = null !== (bf = null === ff || void 0 === ff ? void 0 : ff.getFocused()) && void 0 !== bf ? bf : null,
          nf = null !== Lf && void 0 !== Lf && Lf.closest("[data-pad-row]") ? "x" : "y",
          Ef = null !== (ef = Lf ? Qf(Lf, nf, tf) : null) && void 0 !== ef ? ef : Af(tf, nf);
        if (!Ef) return;
        const af = Lf ? (0, Mf.B)(Lf) : null;
        if (jf(Ef, nf, If * ("y" === nf ? Ef.clientHeight : Ef.clientWidth) * .85), !ff || !af) return;
        const df = Rf(Ef),
          sf = ff.getEnabledCandidates(tf).filter((ff => Ef.contains(ff) && Pf(ff.getBoundingClientRect(), df))),
          Df = BI(af, sf.map((ff => ff.getBoundingClientRect())));
        Df >= 0 && ff.setFocus(sf[Df], {
          scroll: !1,
          byUser: !0
        })
      };
    let iI = null;
    const MI = (ff, tf) => {
        var If, bf;
        const ef = tf.querySelector("[data-pad-friends-column]"),
          Lf = ff.getFocused();
        if (!ef || !Lf || !ef.contains(Lf)) return !1;
        const nf = ff.getEnabledCandidates(tf).filter((ff => !ef.contains(ff))),
          Ef = BI((0, Mf.B)(Lf), nf.map((ff => ff.getBoundingClientRect()))),
          af = null === (If = iI) || void 0 === If ? void 0 : If.deref();
        return ff.setFocus(null !== af && void 0 !== af && af.isConnected ? af : null !== (bf = nf[Ef]) && void 0 !== bf ? bf : null, {
          byUser: !0
        }), !0
      },
      WI = ff => {
        const tf = (0, sf.h)(ff);
        return (0, Xf.L)(tf) || DI.u.some((ff => (0, sf.h)(ff) === tf)) ? null : tf
      },
      qI = (ff, tf) => {
        const If = WI(tf);
        return null !== If && ff.wasPressed(If)
      },
      gI = function(ff, tf, If) {
        let bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ef = (ff => {
            var tf, If;
            return null !== (tf = null === (If = hI(ff)) || void 0 === If ? void 0 : If.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== tf ? tf : null
          })(tf),
          Lf = ff && ef ? new Set(ff.getEnabledCandidates(tf)) : null;
        (0, dI.c)(), If === cI.r.SETTINGS && (0, sI.i)(af.c.get("openEverythingMenuName")) ? af.c.set({
          openEverythingMenuName: If
        }) : (0, sI.L)((0, mI.d)("padMenuShortcut"), If, bf), ff && Lf && ef && vI(ff, tf, Lf, ef.closest("[data-pad-tabs]"))
      },
      pI = ff => null !== ff.closest(".Dropdown-root") || null !== ff.querySelector(".Dropdown-root.is-open"),
      FI = ff => null !== (0, yI.d)() && "popup" !== ff.layer.kind && !hI(ff.root) && !pI(ff.root),
      HI = (0, of.c)(Xf.fb),
      fb = (0, of.c)(Xf.fb),
      tb = (ff, tf, If) => {
        if (((ff, tf) => {
            const If = (0, sf.h)("chat");
            return jI(tf) && ff.isHeld(If) ? "hold" === RI.update(ff.wasPressed(If), ff.isHeld(If), performance.now(), Cf.b[(0, zf.g)().tapHoldTime].wheelMs) && (Df.c.consumeButton(If), df.f.Os(VI.m), !0) : (RI.release(), !1)
          })(tf, If.layer.kind)) return !0;
        const bf = If.root;
        for (const [nf, Ef] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (tf.wasPressed((0, sf.h)(nf))) {
            const tf = pI(bf) ? null : hI(bf);
            if (tf) NI(ff, bf, tf, Ef);
            else if (FI(If)) {
              var ef;
              const tf = ff ? new Set(ff.getEnabledCandidates(bf)) : null;
              null !== (ef = (0, yI.d)()) && void 0 !== ef && ef(Ef) && ff && tf && vI(ff, bf, tf, null)
            } else ff && ZI(ff, bf, Ef);
            return !0
          } for (const [nf, Ef, af] of [
            ["menuPageUp", -1, HI],
            ["menuPageDown", 1, fb]
          ]) {
          const If = (0, sf.h)(nf);
          if (tf.wasPressed(If) && af.reset(), af.update(tf.isHeld(If), performance.now())) return xI(ff, bf, Ef), !0
        }
        const Lf = "popup" === If.layer.kind;
        return qI(tf, "pause") ? (Lf || (0, sI.n)() && "menu" !== If.layer.kind || gI(ff, bf, (0, sI.n)() ? cI.r.SETTINGS : (0, PI.d)()), !0) : !!qI(tf, "leaderboard") && ("home" === If.layer.kind ? (ff => {
          const tf = [...ff.querySelectorAll("[data-pad-notifications]")].find(ft.n);
          tf && (0, Mf.b)(tf)
        })(bf) : Lf || gI(ff, bf, cI.r.LOBBY_LEADERBOARD, "inGame" === af.c.get("gameState")), !0)
      },
      Ib = (ff, tf, If) => {
        if (tb(ff, tf, If)) return !0;
        const bf = "home" === If.layer.kind;
        if (tf.wasPressed((0, sf.h)("menuSecondary"))) {
          const tf = ff.getFocused(),
            ef = tf ? XI(tf) : null;
          if (ef) return (0, Mf.b)(ef), !0;
          if (bf) {
            const tf = If.root.querySelector("[data-pad-search] input");
            return tf && (0, ft.q)(tf, If.root) ? (ff.setFocus(tf, {
              byUser: !0
            }), (0, Mf.b)(tf)) : af.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!bf || !qI(tf, "inventory")) && (((ff, tf) => {
          var If, bf;
          const ef = tf.querySelector("[data-pad-friends-column]");
          if (!ef || !(0, ft.n)(ef)) return void(0, sI.L)((0, mI.d)("padMenuShortcut"), cI.r.SOCIAL);
          if (MI(ff, tf)) return;
          const Lf = null !== (If = null === (bf = ef.querySelector("[data-pad-friends-start]")) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : -1 / 0,
            nf = ff.getEnabledCandidates(ef),
            Ef = nf.filter((ff => ff.getBoundingClientRect().top >= Lf)),
            af = Ef.length > 0 ? Ef : nf,
            df = YI(af.map((ff => ff.getBoundingClientRect())));
          ff.setFocus(df >= 0 ? af[df] : null, {
            byUser: !0
          })
        })(ff, If.root), !0)
      },
      bb = ff => {
        var tf, If, bf;
        const ef = (0, Mf.E)(ff);
        if (null !== ef) return ef;
        const Lf = (null !== (tf = null !== (If = null !== (bf = ff.getAttribute("aria-label")) && void 0 !== bf ? bf : ff.getAttribute("title")) && void 0 !== If ? If : ff.textContent) && void 0 !== tf ? tf : "").replace(/\s+/g, " ").trim();
        return Lf ? `${ff.tagName}:${Lf.slice(0,100)}` : null
      };
    class eb {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ff) {
        const tf = this.history.indexOf(ff);
        if (tf >= 0) {
          for (const ff of this.history.splice(tf + 1)) this.remembered.delete(ff);
          return !0
        }
        return this.remembered.delete(ff), this.history.push(ff), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ff) {
        this.remembered.delete(ff);
        const tf = this.history.indexOf(ff);
        tf >= 0 && this.history.splice(tf, 1)
      }
      remember(ff, tf, If, bf) {
        const ef = bb(tf),
          Lf = (0, Mf.E)(tf),
          nf = null !== Lf && ((ff, tf) => {
            let If = 0;
            for (const bf of ff.querySelectorAll("[data-pad-key], [href]"))
              if ((bf.getAttribute("data-pad-key") === tf || bf.getAttribute("href") === tf) && (If++, If > 1)) return !0;
            return !1
          })(If, Lf) ? Math.max(0, this.twins(bf(), Lf).indexOf(tf)) : 0;
        this.remembered.set(ff, {
          element: new WeakRef(tf),
          identity: ef,
          ordinal: nf
        })
      }
      has(ff) {
        return this.remembered.has(ff)
      }
      recall(ff, tf) {
        var If, bf;
        const ef = this.remembered.get(ff);
        if (!ef) return null;
        const Lf = ef.element.deref();
        if (Lf && tf.includes(Lf)) return Lf;
        if (null === ef.identity) return null;
        const nf = this.twins(tf, ef.identity);
        return null !== (If = null !== (bf = nf[ef.ordinal]) && void 0 !== bf ? bf : nf[0]) && void 0 !== If ? If : null
      }
      twins(ff, tf) {
        return ff.filter((ff => bb(ff) === tf))
      }
    }
    var Lb = If(1460);
    const nb = ff => {
        const tf = [];
        let If = ff;
        for (; If && If !== document.body;) {
          const ff = getComputedStyle(If).zIndex;
          "auto" !== ff && tf.push(Number(ff) || 0), If = If.parentElement
        }
        return tf.reverse()
      },
      Eb = (ff, tf) => {
        const If = ((ff, tf) => {
          const If = Math.max(ff.length, tf.length);
          for (let Lf = 0; Lf < If; Lf++) {
            var bf, ef;
            const If = (null !== (bf = ff[Lf]) && void 0 !== bf ? bf : 0) - (null !== (ef = tf[Lf]) && void 0 !== ef ? ef : 0);
            if (0 !== If) return If
          }
          return 0
        })(nb(ff), nb(tf));
        if (0 !== If) return If > 0;
        if (ff.contains(tf)) return !1;
        if (tf.contains(ff)) return !0;
        const bf = ff.compareDocumentPosition(tf);
        return !!(bf & Node.DOCUMENT_POSITION_PRECEDING) || !(bf & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      ab = (ff, tf) => {
        var If;
        return null !== (If = Eb(ff.root, tf.root)) && void 0 !== If ? If : ff.order > tf.order
      },
      db = (ff, tf) => tf.some((tf => !tf.contains(ff) && !ff.contains(tf) && !0 === Eb(tf, ff)));
    let cb = null,
      sb = null,
      Db = -1;
    const zb = () => {
        var ff;
        const tf = null === (ff = document.timeline) || void 0 === ff ? void 0 : ff.currentTime,
          If = "number" === typeof tf ? tf : null;
        if (null !== If && If === sb && Db === (0, Lb.b)()) return cb;
        let bf = null;
        const ef = [],
          Lf = [...document.querySelectorAll("[data-pad-covers]")].filter(ft.n);
        for (const nf of (0, Lb.d)()) {
          const ff = nf.getRoot(),
            tf = !!ff && (0, ft.n)(ff) && !db(ff, Lf);
          if (nf.shown && !tf && ef.push(nf), nf.shown = tf, !ff || !tf) continue;
          const If = {
            layer: nf,
            root: ff,
            order: nf.order
          };
          bf && !ab(If, bf) || (bf = If)
        }
        cb = bf, sb = If, Db = (0, Lb.b)();
        for (const nf of ef)(0, Lb.h)(nf);
        return cb
      },
      ub = () => {
        const ff = zb();
        return !(null === ff || void 0 === ff || !ff.layer.close) && (ff.layer.close(), sb = null, !0)
      },
      Xb = () => {
        var ff, tf;
        return null !== (ff = null === (tf = zb()) || void 0 === tf ? void 0 : tf.root) && void 0 !== ff ? ff : null
      },
      ob = ff => ff ? {
        ...ff,
        root: Xb()
      } : null;
    let Cb = null,
      wb = null,
      Ub = (0, zf.g)().menuNavigation,
      Jb = null;
    const rb = new Tf;
    let Tb = null;
    df.f.subscribe(zf.d, (() => {
      const ff = (0, zf.g)().menuNavigation;
      ff !== Ub && (Ub = ff, Cb = null, wb = null)
    }));
    const Ob = () => {
        var ff;
        return null !== (ff = Cb) && void 0 !== ff ? ff : (0, zf.g)().menuNavigation
      },
      kb = ff => {
        if (Qb()) {
          if (Jb = ob(ff), "hybrid" === Ob()) return rb.lock(), void(wb = wb ? null : Xb());
          Cb = "focus" === Ob() ? "cursor" : "focus"
        }
      },
      Kb = () => {
        const ff = Jb;
        return Jb = null, ff
      };
    let lb = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Bb = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const If = lb.root === ff,
          bf = If ? lb.firstSeenMs : tf,
          ef = lb.has || tf - bf > 1e3;
        return (!If || !ef || tf - lb.atMs > 250) && (lb = {
          root: ff,
          firstSeenMs: bf,
          atMs: tf,
          has: (0, ft.j)(ff)
        }), lb.has
      },
      Qb = () => {
        const ff = Xb();
        return null !== ff && Bb(ff)
      },
      Yb = () => {
        const ff = zb();
        return wb && (null === ff || void 0 === ff ? void 0 : ff.root) !== wb && (wb = null), (ff => {
          let {
            mode: tf,
            hasLayer: If,
            hasCandidates: bf,
            hybridCursorEngaged: ef
          } = ff;
          return If ? "cursor" !== tf && bf() ? "hybrid" === tf && ef ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Ob(),
          hasLayer: null !== ff,
          hasCandidates: () => null !== ff && Bb(ff.root),
          hybridCursorEngaged: null !== wb
        })
      },
      Ab = () => "hybrid" === Ob() && Qb(),
      Sb = "pad-focused";
    var Vb = If(6287),
      jb = If(8808);
    const Rb = "[data-pad-destructive]",
      Pb = `${Rb}, [data-pad-back]`,
      yb = ff => ({
        rect: ff.getBoundingClientRect(),
        destructive: ff.matches(Rb),
        closes: null !== ff.closest("[data-pad-close-button]"),
        unavailable: ff.matches("[data-pad-unavailable]")
      }),
      mb = ff => {
        let {
          destructive: tf,
          closes: If,
          unavailable: bf
        } = ff;
        return tf ? If ? 2 : 3 : bf ? 1 : 0
      },
      hb = ff => {
        let tf = -1;
        for (let If = 0; If < ff.length; If++) {
          if (tf < 0) {
            tf = If;
            continue
          }
          const bf = ff[If],
            ef = ff[tf];
          mb(bf) === mb(ef) ? QI(bf.rect, ef.rect) < 0 && (tf = If) : mb(bf) < mb(ef) && (tf = If)
        }
        return tf
      },
      vb = "[data-pad-tabs]",
      Nb = "[data-pad-tab]",
      Gb = (ff, tf) => {
        const If = ff.querySelector(`${Nb}[data-pad-selected='true']`);
        return If && tf.includes(If) ? If : null
      },
      Zb = (ff, tf) => {
        let If = tf;
        for (let bf = tf.parentElement; bf && !bf.contains(ff); bf = bf.parentElement) If = bf;
        return If
      };
    class xb {
      constructor() {
        this.contentReturn = null
      }
      redirect(ff, tf, If, bf) {
        var ef, Lf;
        const nf = ff.closest(vb),
          Ef = tf.closest(vb);
        var af;
        if (Ef && Ef !== nf) return nf || (this.contentReturn = new WeakRef(ff)), null !== (af = Gb(Ef, If)) && void 0 !== af ? af : tf;
        if (!nf || Ef) return tf;
        const df = Zb(ff, tf),
          sf = null === (ef = this.contentReturn) || void 0 === ef ? void 0 : ef.deref();
        return sf && df.contains(sf) && If.includes(sf) ? sf : null !== (Lf = this.pickRegionStart(df, Qf(tf, "y", bf), If)) && void 0 !== Lf ? Lf : tf
      }
      findTabContent(ff, tf, If) {
        const bf = ff.closest(vb);
        if (!bf || !ff.matches(Nb) || bf.contains(tf)) return null;
        const ef = tf.closest(vb);
        if (ef && Number(ef.dataset.padTabs) <= Number(bf.dataset.padTabs)) return null;
        const Lf = Zb(ff, tf);
        return If.some((ff => Lf.contains(ff) && !ff.closest(Pb))) || !tf.closest(Pb) ? Lf : null
      }
      pickContentStart(ff, tf, If) {
        return this.contentReturn = null, this.pickRegionStart(ff, Qf(ff, "y", If), tf)
      }
      pickReplacedContentStart(ff, tf, If, bf) {
        if (!tf.contains(ff)) return null;
        const ef = Zb(tf, ff),
          Lf = If.filter((ff => tf.contains(ff) && !ef.contains(ff) && !ff.closest(Pb)));
        return 0 === Lf.length ? null : (this.contentReturn = null, this.pickRegionStart(tf, Qf(Lf[0], "y", bf), Lf))
      }
      backToStrip(ff, tf, If) {
        if (ff.closest(vb)) return null;
        const bf = hI(If);
        for (const ef of If.querySelectorAll(vb)) {
          if (Number(ef.dataset.padTabs) <= 1 || ef === bf) continue;
          const Lf = Gb(ef, tf),
            nf = Lf ? Zb(ff, ef).parentElement : null;
          if (Lf && nf && nf !== If && If.contains(nf)) return this.contentReturn = new WeakRef(ff), Lf
        }
        return null
      }
      pickRegionStart(ff, tf, If) {
        const bf = Rf(tf),
          ef = ff => {
            const tf = If.filter((tf => ff.contains(tf) && !tf.closest(vb) && Pf(tf.getBoundingClientRect(), bf))),
              ef = hb(tf.map(yb));
            return ef >= 0 ? tf[ef] : null
          };
        for (const Lf of (0, ft.h)(ff)) {
          const ff = ef(Lf);
          if (ff) return ff
        }
        for (const Lf of ff.querySelectorAll(vb)) {
          const ff = Gb(Lf, If);
          if (ff) return ff
        }
        return ef(ff)
      }
    }
    const ib = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Mb = ".Dropdown-root.is-open > .Dropdown-menu",
      Wb = "[data-pad-no-step-in]",
      qb = "[data-pad-tabs]",
      gb = "[data-pad-press-area]",
      pb = ff => {
        let tf = ff;
        for (let If = 0; tf && If <= 4; If++, tf = tf.parentElement) {
          const If = tf.querySelector(".CircleInfo");
          if (If) return tf === ff || tf.querySelectorAll(ft.c).length <= 1 ? If : null;
          if (tf !== ff && tf.querySelectorAll(ft.c).length > 1) return null
        }
        return null
      },
      Fb = (ff, tf, If) => {
        (0, Mf.s)(ff, tf, If);
        const bf = null !== ff && void 0 !== ff && ff.isConnected ? pb(ff) : null,
          ef = pb(tf);
        bf !== ef && (0, Mf.s)(bf, ef, ef ? (0, Mf.B)(ef) : If, {
          leaveBelow: ff,
          enterBelow: tf
        })
      },
      Hb = ff => ff.getBoundingClientRect(),
      fe = (ff, tf, If) => {
        const bf = new Set(If);
        for (let ef = ff; ef; ef = ef === tf ? null : ef.parentElement)
          if (bf.has(ef)) return ef;
        return null
      },
      te = (ff, tf) => !ff.root || ff.root === tf || tf.matches(Mb) && ff.root.contains(tf);
    const Ie = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new eb, this.tabStripNav = new xb, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, of.c)(Xf.w), this.dpadRepeats = new Map(Xf.F.map((ff => [ff, (0, of.c)(Xf.H)]))), this.stickRepeat = new Xf.b((0, of.c)(Xf.kb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ff = Df.c.register({
            name: "focus",
            isActive: () => (0, uf.j)() && "focus" === Yb(),
            onFrame: ff => {
              this.onFrame(ff)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ff => (0, Df.g)(ff) || ff === (0, sf.h)("menuConfirm") && (0, Mf.H)((0, uf.e)())
          }),
          tf = (0, Lb.i)((ff => {
            const tf = (0, Lb.o)(ff);
            null === ff.memoryKey && this.memory.forget(tf), tf === this.layerKey && (this.layerKey = null)
          }));
        let If = -1 / 0;
        const bf = nf.h.onFrame((ff => {
            (0, uf.j)() || ff.timestampMs - If < 100 || (If = ff.timestampMs, zb())
          })),
          ef = ff => {
            ff.isTrusted && ff.target instanceof Element && nf.h.getActivePad() && this.noteChosenStop(ff.target)
          };
        return document.addEventListener("click", ef, !0), () => {
          ff(), tf(), bf(), document.removeEventListener("click", ef, !0), this.deactivate()
        }
      }
      noteChosenStop(ff) {
        var tf, If;
        const bf = zb();
        if (!bf || !bf.root.contains(ff)) return;
        const ef = null !== (tf = null === (If = ff.closest(".Dropdown-root")) || void 0 === If ? void 0 : If.querySelector(".Dropdown-control")) && void 0 !== tf ? tf : ff,
          Lf = fe(ef, bf.root, this.getEnabledCandidates(bf.root));
        if (!Lf) return;
        const nf = (0, Lb.o)(bf.layer);
        nf === this.layerKey && bf.root === this.layerRoot || this.beginLayer(bf, nf), this.wasActive ? this.setFocus(Lf, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Lf, this.lastFocusedCentre = (0, Mf.B)(Lf), this.rememberFocus(Lf), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
      deactivate() {
        var ff;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ff of this.dpadRepeats.values()) ff.reset();
          this.stickRepeat.reset(), null !== (ff = this.focused) && void 0 !== ff && ff.isConnected && Fb(this.focused, null, (0, Mf.B)(this.focused)), this.notify()
        }
      }
      setFocus(ff) {
        var tf;
        let {
          scroll: If = !0,
          byUser: bf = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (bf && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ff === this.focused) return;
        const ef = null !== (tf = this.focused) && void 0 !== tf && tf.isConnected ? this.focused : null;
        if (this.focused = ff, ff) {
          If && (ff.classList.add(Sb), ff.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), bf && ((ff, tf) => {
            const If = tf.closest("[data-pad-friends-column]");
            If && ff && !If.contains(ff) && (iI = new WeakRef(ff))
          })(ef, ff);
          const tf = (0, Mf.B)(ff);
          this.lastFocusedCentre = tf, this.movedInLayer && this.rememberFocus(ff), Fb(ef, ff, tf), "false" === ff.getAttribute("aria-pressed") && ff.closest("[data-pad-select-on-focus]") && (0, Mf.b)(ff)
        } else ef && Fb(ef, null, (0, Mf.B)(ef));
        this.notify()
      }
      rememberFocus(ff) {
        const tf = this.layerRoot;
        this.layerKey && tf && this.memory.remember(this.layerKey, ff, tf, (() => this.getEnabledCandidates(tf)))
      }
      noteCursorActivation(ff) {
        const tf = zb();
        if (!tf || !tf.root.contains(ff)) return;
        const If = this.getEnabledCandidates(tf.root),
          bf = new Set(If);
        let ef = ff;
        for (; ef && !bf.has(ef);) ef = ef === tf.root ? null : ef.parentElement;
        if (!(ef instanceof HTMLElement)) return;
        const Lf = (0, Lb.o)(tf.layer);
        this.memory.enter(Lf), this.memory.remember(Lf, ef, tf.root, (() => If))
      }
      notePageEnteredByCursor(ff) {
        return this.memory.enter(ff)
      }
      recallStop(ff, tf) {
        return this.findRemembered(ff, tf)
      }
      focusWhenFound(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ff,
          untilMs: performance.now() + tf,
          holdWhile: If
        }
      }
      getEnabledCandidates(ff) {
        return (0, ft.e)(ff).filter((ff => !(0, ft.u)(ff)))
      }
      onFrame(ff) {
        var tf;
        const If = zb();
        if (!If) return;
        const bf = null !== (tf = this.findOpenDropdown(If)) && void 0 !== tf ? tf : If,
          ef = performance.now(),
          Lf = (0, Lb.o)(bf.layer);
        if (Lf !== this.layerKey || bf.root !== this.layerRoot) {
          const tf = this.focused;
          if (null !== this.layerKey && bf.root === this.layerRoot && tf && (0, ft.q)(tf, bf.root)) this.continueLayer(Lf, tf), this.wasActive || this.resume(bf.root, ef);
          else {
            const tf = !this.wasActive && !ff.wokeDevice,
              nf = "death" === this.layerKind || tf,
              Ef = this.enterLayer(bf, Lf);
            "popup" !== bf.layer.kind || bf !== If || Ef ? "menu" === bf.layer.kind && nf && "inGame" === af.c.get("gameState") && !(0, dI.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = ef + Vb.d) : (this.pressGuardExtends = tf, this.pressGuardUntilMs = ef + (tf ? Vb.d : nf ? 500 : 250))
          }
        } else this.wasActive || this.resume(bf.root, ef);
        if (this.layerKind = bf.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ff.wokeDevice && this.focusPointedStop(bf.root), this.validateFocus(bf, ef), ef < this.pressGuardUntilMs && this.pressGuardExtends && (ff.wasPressed((0, sf.h)("menuConfirm")) || ff.wasPressed((0, sf.h)("menuBack"))) && (this.pressGuardUntilMs = ef + Vb.d), ef >= this.pressGuardUntilMs && this.handleButtons(ff, bf)) return;
        const nf = "hybrid" === Ob();
        if (nf && (ff => {
            const tf = Xb();
            return tf !== Tb && (Tb = tf, rb.lock()), rb.update(ff, (0, zf.g)().moveDeadzone)
          })(ff.leftStick)) return Ef = this.getHandoff(), Jb = ob(Ef), wb = Xb(), void Df.c.handOffHeldInput();
        var Ef;
        this.handleDirections(ff, bf, ef, !nf), this.handleScroll(ff, bf)
      }
      findOpenDropdown(ff) {
        const tf = ff.root.querySelector(Mb);
        if (!tf || !(0, ft.n)(tf)) return null;
        let If = this.dropdownLayers.get(tf);
        return If || (this.dropdownLayerCounter++, If = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ff.layer.kind,
          getRoot: () => tf,
          close: () => {
            (0, Mf.n)(tf)
          },
          memoryKey: null
        }, this.dropdownLayers.set(tf, If)), {
          layer: If,
          root: tf,
          order: ff.order
        }
      }
      focusPointedStop(ff) {
        const tf = (0, uf.e)(),
          If = tf ? document.elementFromPoint(tf.x, tf.y) : null;
        if (!If || !ff.contains(If)) return;
        const bf = fe(If, ff, this.getEnabledCandidates(ff));
        bf && this.setFocus(bf, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ff, tf) {
        const If = this.beginLayer(ff, tf),
          bf = Kb();
        return bf && te(bf, ff.root) ? (this.takeOver(ff.root, bf, this.enteredLayerAtMs), If) : (this.restoreLayerFocus(ff.root, If), If)
      }
      beginLayer(ff, tf) {
        return this.layerKey = tf, this.layerRoot = ff.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(tf)
      }
      restoreLayerFocus(ff, tf) {
        const If = tf && this.layerKey ? this.findRemembered(ff, this.layerKey) : null;
        this.restoredFromMemory = null !== If, this.setFocus(null !== If && void 0 !== If ? If : this.pickInitial(ff, {
          waitForContent: !0
        }))
      }
      continueLayer(ff, tf) {
        this.layerKey = ff;
        const If = this.memory.enter(ff);
        this.restoreOnFocusLoss = If, this.movedInLayer && !If && this.rememberFocus(tf)
      }
      resume(ff, tf) {
        var If;
        const bf = Kb();
        bf && te(bf, ff) ? this.takeOver(ff, bf, tf) : null !== (If = this.focused) && void 0 !== If && If.isConnected && Fb(null, this.focused, (0, Mf.B)(this.focused))
      }
      pickPreferred(ff) {
        var tf;
        return null !== (tf = this.layerKey ? this.findRemembered(ff, this.layerKey) : null) && void 0 !== tf ? tf : this.pickInitial(ff, {
          waitForContent: !0
        })
      }
      findRemembered(ff, tf) {
        return this.memory.has(tf) ? this.memory.recall(tf, this.getEnabledCandidates(ff)) : null
      }
      getHandoff() {
        var ff, tf, If;
        const bf = null !== (ff = this.focused) && void 0 !== ff && ff.isConnected ? this.focused : null,
          ef = null !== (tf = this.layerRoot) && void 0 !== tf && tf.isConnected ? this.layerRoot : null;
        return {
          point: bf ? (0, Mf.B)(bf) : null !== (If = this.lastFocusedCentre) && void 0 !== If ? If : this.getLayerStartPoint(ef),
          element: bf,
          direction: null
        }
      }
      getLayerStartPoint(ff) {
        if (!ff) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const tf = this.pickInitial(ff, {
          includeDisabled: !0
        });
        return (0, Mf.B)(null !== tf && void 0 !== tf ? tf : ff)
      }
      takeOver(ff, tf, If) {
        const {
          element: bf,
          direction: ef,
          point: Lf
        } = tf, nf = bf instanceof HTMLElement && (0, ft.q)(bf, ff) ? bf : null;
        if (!ef) {
          const tf = this.focused;
          return nf ? this.setFocus(nf, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ff, Lf), void(this.focused && this.focused === tf && this.focused.isConnected && Fb(null, this.focused, (0, Mf.B)(this.focused)))
        }
        if (this.dpadRepeats.get(ef).update(!0, If), nf) return this.setFocus(nf, {
          scroll: !1,
          byUser: !0
        }), void this.move(ff, ef, If, !0);
        const Ef = this.getEnabledCandidates(ff),
          af = Ef.map(Hb),
          df = TI(new DOMRect(Lf.x, Lf.y, 0, 0), af, ef),
          sf = df >= 0 ? df : BI(Lf, af);
        this.setFocus(sf >= 0 ? Ef[sf] : this.pickInitial(ff), {
          byUser: !0
        })
      }
      focusNearest(ff, tf) {
        const If = this.getEnabledCandidates(ff),
          bf = BI(tf, If.map(Hb));
        this.setFocus(bf >= 0 ? If[bf] : this.pickInitial(ff), {
          byUser: !0
        })
      }
      pickDefault(ff) {
        let {
          includeDisabled: tf = !1,
          exclude: If = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bf = [...ff.querySelectorAll(ib)].filter((bf => (null === If || void 0 === If || !If.has(bf)) && (tf ? (0, ft.w)(bf, ff) : (0, ft.q)(bf, ff)))),
          ef = hb(bf.map(yb));
        return ef >= 0 ? bf[ef] : null
      }
      pickNewAreaStart(ff, tf) {
        const If = [...ff.querySelectorAll(gb)].filter(ft.n);
        for (const bf of [...(0, ft.h)(ff), ...If]) {
          if (tf.has(bf)) continue;
          const ff = this.getEnabledCandidates(bf),
            If = hb(ff.map(yb));
          if (If >= 0) return ff[If]
        }
        return null
      }
      pickInitial(ff) {
        let {
          includeDisabled: tf = !1,
          waitForContent: If = !1,
          enteredAtMs: bf = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ef = this.pickDefault(ff, {
          includeDisabled: tf
        });
        if (ef) return ef;
        const Lf = ff => tf ? (0, ft.e)(ff) : this.getEnabledCandidates(ff);
        let nf = [];
        for (const zf of (0, ft.h)(ff))
          if (nf = Lf(zf), nf.length > 0) break;
        if (0 === nf.length) {
          if (If && performance.now() - bf < 1e4 && (0, ft.m)(ff)) return null;
          nf = Lf(ff)
        }
        const Ef = nf.map(Hb),
          af = Rf(null),
          df = nf.filter(((ff, tf) => Pf(Ef[tf], af))),
          sf = df.length > 0 ? df : nf,
          Df = hb(sf.map(yb));
        return Df >= 0 ? sf[Df] : null
      }
      validateFocus(ff, tf) {
        if (this.pendingFocus) {
          var If, bf;
          const ef = this.pendingFocus.find();
          if (ef && (0, ft.q)(ef, ff.root)) return this.pendingFocus = null, void this.setFocus(ef, {
            byUser: !0
          });
          tf > this.pendingFocus.untilMs && (null === (If = (bf = this.pendingFocus).holdWhile) || void 0 === If || !If.call(bf)) && (this.pendingFocus = null)
        }
        const ef = this.focused,
          Lf = !!ef && (0, ft.q)(ef, ff.root);
        if (!(!Lf && ef && ef === this.lastActivated && tf - this.lastActivatedAtMs < 5e3 && ff.root.contains(ef) && (0, ft.n)(ef) && (0, ft.u)(ef))) {
          if (!Lf && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = tf, void this.restoreLayerFocus(ff.root, !0);
          if ((!Lf || !this.movedInLayer && !this.scrolledInLayer) && !(tf - this.lastRefocusCheckMs < (Lf ? 200 : 50)))
            if (this.lastRefocusCheckMs = tf, Lf) {
              const If = tf - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ff.root) : null,
                bf = null !== If && void 0 !== If ? If : this.restoredFromMemory ? null : this.pickDefault(ff.root);
              bf && bf !== ef && this.setFocus(bf)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const tf = this.pendingFocus;
                return this.focusNearest(ff.root, this.lastFocusedCentre), void(this.pendingFocus = tf)
              }
              this.setFocus(this.pickPreferred(ff.root))
            }
        }
      }
      handleButtons(ff, tf) {
        if (ff.wasPressed((0, sf.h)("menuToggleCursor"))) return kb(this.getHandoff()), !0;
        if (ff.wasPressed((0, sf.h)("menuBack"))) {
          const ff = (0, Mf.n)(tf.root);
          return ff ? this.setFocus(ff, {
            byUser: !0
          }) : MI(this, tf.root) || ((0, Mf.f)(tf.root) ? this.returnToOpener(tf.root) : this.backToStrip(tf.root) || ub()), !0
        }
        const If = (0, sf.h)("menuConfirm");
        var bf, ef;
        ff.wasPressed(If) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (bf = null === (ef = this.focused) || void 0 === ef ? void 0 : ef.getAttribute("data-pad-repeat")) && void 0 !== bf ? bf : null, this.confirmRepeated = ff.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ff.wasReleased(If)) {
          const ff = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ff && !this.confirmRepeated && ff === this.focused && ff.isConnected && !(0, ft.u)(ff)) {
            const If = ff.matches("[data-pad-tab]") ? ff.closest(qb) : null;
            If ? this.enterTab(ff, If, tf.root, performance.now()) : this.activate(ff)
          }
          return !0
        }
        return this.repeatConfirm(ff, If), Ib(this, ff, tf)
      }
      repeatConfirm(ff, tf) {
        const If = this.confirmPressedOn;
        If && null !== this.confirmRepeatKey && ff.isHeld(tf) && (If === this.focused && If.isConnected && !(0, ft.u)(If) && If.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? If.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(If)) : this.confirmRepeatKey = null)
      }
      backToStrip(ff) {
        const tf = this.focused;
        if (!(0, zf.g)().menuBackToCategories) return !1;
        const If = null !== tf && void 0 !== tf && tf.isConnected ? this.tabStripNav.backToStrip(tf, this.getEnabledCandidates(ff), ff) : null;
        return If && this.setFocus(If, {
          byUser: !0
        }), null !== If
      }
      returnToOpener(ff) {
        const tf = this.lastActivatedKey;
        tf && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var If;
          return null !== (If = this.getEnabledCandidates(ff).find((ff => (0, Mf.E)(ff) === tf))) && void 0 !== If ? If : null
        })))
      }
      activate(ff) {
        var tf;
        if ((0, jb.b)(ff) || (0, Mf.G)(ff)) return;
        this.lastActivatedKey = null !== (tf = (0, Mf.E)(ff)) && void 0 !== tf ? tf : this.lastActivatedKey, this.lastActivated = ff, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ff);
        const If = this.layerRoot;
        if (If) {
          const tf = new Set(If.querySelectorAll(ib)),
            bf = new Set(If.querySelectorAll(`[data-pad-initial-area], ${gb}`)),
            ef = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var ef;
            return (0, ft.q)(ff, If) ? null : null !== (ef = this.pickDefault(If, {
              exclude: tf
            })) && void 0 !== ef ? ef : this.pickNewAreaStart(If, bf)
          }), 5e3, (() => ff.isConnected && (0, ft.u)(ff) && performance.now() - ef < 6e4))
        }(0, Mf.b)(ff), (0, Mf.j)(ff)
      }
      handleDirections(ff, tf, If, bf) {
        const ef = jI(tf.layer.kind) ? (0, sf.h)("chat") : null;
        for (const Ef of Xf.F) {
          this.dpadRepeats.get(Ef).update(ff.isHeld(Ef), If) && (Ef !== ef || ff.wasPressed(Ef)) && this.move(tf.root, Ef, If, !0)
        }
        const Lf = bf ? (0, Xf.j)(ff.leftStick, (0, zf.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          nf = this.stickRepeat.update((0, Xf.ob)(Lf), If);
        if (nf && this.move(tf.root, nf, If, !0), this.retryMove && If >= this.retryMove.atMs) {
          const {
            direction: ff
          } = this.retryMove;
          this.retryMove = null, this.move(tf.root, ff, If, !1)
        }
      }
      move(ff, tf, If, bf) {
        var ef;
        let Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (ef = this.tabOpenWait) || void 0 === ef ? void 0 : ef.wait) && tf === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const nf = this.focused;
        if (!nf || !nf.isConnected) {
          const tf = this.pickInitial(ff);
          return void(tf && this.setFocus(tf, {
            byUser: !0
          }))
        }
        const Ef = "Left" === tf || "Right" === tf,
          af = Ef ? (0, jb.b)(nf) : null;
        if (af) return void af.adjust("Left" === tf ? -1 : 1);
        const df = ff => null !== ff.closest("[data-pad-friends-column]"),
          sf = df(nf),
          Df = Hb(nf),
          zf = Ef || nf.closest(qb) ? null : (ff => {
            const tf = new Map;
            return If => {
              const bf = If.closest(qb);
              if (!bf) return !1;
              let ef = tf.get(bf);
              if (void 0 === ef) {
                const If = Hb(bf);
                ef = rI(ff, If) && (If.right <= ff.left || If.left >= ff.right), tf.set(bf, ef)
              }
              return ef
            }
          })(Df),
          uf = null !== nf.closest(Wb),
          Xf = this.getEnabledCandidates(ff).filter((ff => ff !== nf && (Ef || df(ff) === sf) && !(null !== zf && void 0 !== zf && zf(ff)) && (uf || !ff.closest(Wb)))),
          of = Xf.map(Hb),
          Cf = Qf(nf, "y", ff),
          wf = Rf(Cf);
        if (!Lf && !Pf(Df, wf)) {
          const ff = Xf.filter(((ff, tf) => Pf(of [tf], wf)));
          if (ff.length > 0) {
            const tf = {
              x: wf.left + wf.width / 2,
              y: wf.top + wf.height / 2
            };
            return void this.setFocus(ff[BI(tf, ff.map(Hb))], {
              byUser: !0
            })
          }
        }
        const Uf = Ef ? ((ff, tf, If) => {
            const bf = Hb(ff),
              ef = ff.closest(qb),
              Lf = ef ? Hb(ef) : null;
            return tf.map(((tf, nf) => {
              const Ef = If[nf];
              if (Ef.bottom > bf.top && Ef.top < bf.bottom) return !0;
              const af = tf.closest(qb);
              if (ef && Lf) return af !== ef && (null !== af || Ef.bottom <= Lf.top || Ef.top >= Lf.bottom);
              if (af) return !rI(bf, Hb(af));
              let df = ff;
              for (let If = ff.parentElement; If && !If.contains(tf); If = If.parentElement) df = If;
              const sf = Hb(df);
              return Ef.right > sf.left && Ef.left < sf.right
            }))
          })(nf, Xf, of) : void 0,
          Jf = Ef && !nf.closest(qb) ? (ff => ff.map((ff => !ff.closest(Pb))))(Xf) : void 0,
          rf = ((ff, tf) => {
            const If = [];
            for (let ef = ff; ef; ef = ef.parentElement) If.push(ef);
            const bf = new Map;
            return If.forEach(((ff, tf) => {
              bf.set(ff, If.length - 1 - tf)
            })), tf.map((ff => {
              for (let tf = ff; tf; tf = tf.parentElement) {
                const ff = bf.get(tf);
                if (void 0 !== ff) return ff
              }
              return -1
            }))
          })(nf, Xf),
          Tf = Ef ? "x" : "y",
          Of = Qf(nf, Tf, ff);
        let kf = TI(Df, of, tf, rf, Uf, Jf);
        if (kf >= 0 && Of && !Of.contains(Xf[kf])) {
          const ff = Xf.flatMap(((ff, tf) => Of.contains(ff) ? [tf] : [])),
            If = tf => tf && ff.map((ff => tf[ff])),
            bf = TI(Df, ff.map((ff => of [ff])), tf, ff.map((ff => rf[ff])), If(Uf), If(Jf));
          kf = bf >= 0 ? ff[bf] : kf
        }
        if (kf >= 0) return void this.moveTo(nf, Xf[kf], Xf, ff, tf, Lf);
        if (!bf) return;
        const Kf = "Right" === tf || "Down" === tf ? 1 : -1;
        if (Of && Vf(Of, Tf, Kf)) {
          const ff = "y" === Tf ? Of.clientHeight : Of.clientWidth;
          jf(Of, Tf, Kf * ff * .5), this.retryMove = {
            direction: tf,
            atMs: If + 80
          }
        }
      }
      moveTo(ff, tf, If, bf, ef, Lf) {
        const nf = this.tabStripNav.findTabContent(ff, tf, If);
        nf && "true" !== ff.dataset.padSelected ? this.openTab(ff, nf, bf, ef) : Lf && !nf || this.setFocus(this.tabStripNav.redirect(ff, tf, If, bf), {
          byUser: !0
        })
      }
      openTab(ff, tf, If, bf) {
        const ef = tf.parentElement;
        (0, Mf.b)(ff), this.focusWhenFound((() => "true" !== ff.dataset.padSelected ? null : tf.isConnected ? this.tabStripNav.pickContentStart(tf, this.getEnabledCandidates(If), If) : ef ? this.tabStripNav.pickReplacedContentStart(ff, ef, this.getEnabledCandidates(If), If) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: bf
        }
      }
      enterTab(ff, tf, If, bf) {
        this.move(If, (ff => {
          const tf = [...ff.querySelectorAll(Nb)].filter((tf => tf.closest(vb) === ff));
          if (tf.length >= 2) {
            const ff = tf[0].getBoundingClientRect(),
              If = tf[1].getBoundingClientRect();
            return Math.abs(If.top - ff.top) > Math.abs(If.left - ff.left) ? "Right" : "Down"
          }
          const If = ff.getBoundingClientRect();
          return If.height > If.width ? "Right" : "Down"
        })(tf), bf, !1, !0), this.focused !== ff || this.pendingFocus || this.activate(ff)
      }
      handleScroll(ff, tf) {
        const If = (0, Xf.j)(ff.rightStick, .2);
        if (0 === If.x && 0 === If.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const bf = ff.dtMs / 1e3;
        for (const Lf of ["x", "y"]) {
          var ef;
          const ff = If[Lf];
          if (0 === ff) continue;
          const nf = null !== (ef = Qf(this.focused, Lf, tf.root)) && void 0 !== ef ? ef : Af(tf.root, Lf);
          if (!nf) continue;
          const Ef = Math.sign(ff) * ff * ff * 1500 * bf + this.scrollRemainder[Lf],
            af = Math.trunc(Ef);
          this.scrollRemainder[Lf] = Ef - af, 0 !== af && (jf(nf, Lf, af), this.scrolledInLayer = !0)
        }
      }
    };
    var be = If(10714);
    var ee = If(11218),
      Le = If(11223);
    const ne = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Ee = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...ne,
          minIntervalMs: 1e3
        },
        preview: {
          ...ne,
          minIntervalMs: 0
        }
      };
    const ae = new class {
        constructor(ff) {
          this.deps = ff, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ff => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ff))
          }
        }
        play(ff, tf) {
          const If = Ee[ff];
          if (!this.deps.isVibrationOn() || If.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const bf = this.lastPlayedMs[ff];
          if (void 0 !== bf && tf - bf < If.minIntervalMs) return !1;
          const ef = this.deps.getActuator();
          if (!ef) return !1;
          this.lastPlayedMs[ff] = tf;
          const {
            duration: Lf,
            strongMagnitude: nf,
            weakMagnitude: Ef
          } = If;
          try {
            ef.playEffect("dual-rumble", {
              duration: Lf,
              strongMagnitude: nf,
              weakMagnitude: Ef
            }).catch(this.logFailure)
          } catch (af) {
            this.logFailure(af)
          }
          return !0
        }
      }({
        getActuator: () => (ff => {
          const tf = null === ff || void 0 === ff ? void 0 : ff.vibrationActuator;
          return "function" === typeof(null === tf || void 0 === tf ? void 0 : tf.playEffect) ? tf : null
        })(nf.h.getActiveGamepad()),
        isVibrationOn: () => (0, zf.g)().vibration,
        isPadInUse: uf.j
      }),
      de = ff => {
        ae.play(ff, performance.now())
      };
    var ce = If(10721),
      se = If(5273),
      De = If(766),
      ze = If(36),
      ue = If(1198);
    class Xe {
      constructor(ff) {
        this.deps = ff
      }
      check() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const tf = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!tf) return "skipped";
        const If = ff ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === If || this.deps.readReportedVisitId() === If ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(If), this.deps.Vs(tf, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const oe = "controllerUsageReportedVisit";
    var Ce = If(1641),
      we = If(2142),
      Ue = If(1761),
      Je = If(1431);
    const re = ff => ({
        translationKey: `controller:${ff}`
      }),
      Te = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: re("padButtonView"),
        Menu: re("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: re("padButtonDpadUp"),
        Down: re("padButtonDpadDown"),
        Left: re("padButtonDpadLeft"),
        Right: re("padButtonDpadRight"),
        Home: re("padButtonHome"),
        LeftStick: re("padButtonLeftStick"),
        RightStick: re("padButtonRightStick")
      },
      Oe = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: re("padButtonCreate"),
          Menu: re("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      ke = (ff, tf) => {
        var If;
        const bf = null !== (If = Oe[ff][tf]) && void 0 !== If ? If : Te[tf];
        return "string" === typeof bf ? bf : (0, ef.w)(Je.f.get().getCurrentLanguageCode(), bf.translationKey)
      },
      Ke = ff => {
        let {
          glyph: tf,
          family: If,
          className: bf
        } = ff;
        const ef = (0, uf.B)(),
          Lf = null !== If && void 0 !== If ? If : ef,
          nf = (0, ce.e)(Lf, tf);
        return (0, vf.jsx)("span", {
          className: hf()("ControllerGlyph", bf),
          role: "img",
          "aria-label": ke(Lf, tf),
          style: {
            "--pad-glyph-mask": `url(${nf})`,
            "--pad-glyph-aspect": (0, ce.c)(Lf, tf)
          }
        })
      };
    var le = If(2373);
    const Be = ff => {
      let {
        action: tf
      } = ff;
      const {
        t: If
      } = (0, ef.B)();
      switch (tf.kind) {
        case "reload":
          return (0, vf.jsx)("span", {
            children: If("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, vf.jsx)(le.d, {
            text: tf.description ? [{
              icon: tf.icon
            }, ` ${tf.description}`] : [{
              icon: tf.icon
            }]
          });
        case "touchButton":
          return (0, vf.jsx)(le.d, {
            text: tf.label
          })
      }
    };
    var Qe = If(11227);
    const Ye = ff => {
      let {
        hold: tf
      } = ff;
      return (0, vf.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${tf.holdMs}ms`
        },
        children: (0, vf.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, tf.id)
    };
    var Ae = If(11247),
      Se = If(11251),
      Ve = If(11259),
      je = If(11238);
    const Re = () => {
        const {
          gameState: ff
        } = (0, af.m)(["gameState"]), tf = (0, uf.y)(), [bf, ef] = (0, yf.useState)(!1), [Lf, nf] = (0, yf.useState)(!1);
        return (0, yf.useEffect)((() => {
          "inGame" === ff && ef(!0)
        }), [ff]), (0, yf.useEffect)((() => {
          if (!bf) return;
          let ff = null,
            tf = !1;
          return Promise.all([If.e(97), If.e(119), If.e(308), If.e(309), If.e(118), If.e(278), If.e(154)]).then((() => If(41861))).then((ff => ff.startWasmPadGameplay)).then((If => {
            tf || (ff = If())
          })).catch((ff => {
            console.error("Pad gameplay failed to load", ff), tf || nf(!0)
          })), () => {
            var If;
            tf = !0, null === (If = ff) || void 0 === If || If()
          }
        }), [bf]), (0, yf.useEffect)((() => {
          Lf && tf && (nf(!1), Ce.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ff => {
            !0 === ff && (0, we.reloadBloxd)()
          })))
        }), [Lf, tf]), (0, vf.jsxs)(vf.Fragment, {
          children: [(0, vf.jsx)(Pe, {}), (0, vf.jsx)(ye, {}), (0, vf.jsx)(me, {})]
        })
      },
      Pe = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, uf.y)(), {
          gameState: If,
          isUiHidden: bf
        } = (0, af.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Lf
        } = (0, zf.q)(), nf = (0, Qe.g)(), Ef = (0, Qe.h)(), [df, Df] = (0, yf.useState)(Ve.b);
        return (0, Ue.e)(je.p, Df), !tf || Lf || bf || "inGame" !== If || !nf && !df ? null : (0, vf.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [nf && (0, vf.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vf.jsx)(Ke, {
              glyph: (0, sf.h)("actionButton")
            }), (0, vf.jsx)(Be, {
              action: nf
            }), Ef && (0, vf.jsx)("span", {
              className: "PadActionHintMore",
              children: ff("controller:gameplayActionWheelHint")
            })]
          }), df && (0, vf.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, vf.jsx)(Ke, {
              glyph: (0, sf.h)("pickBlock")
            }), (0, vf.jsx)("span", {
              children: ff("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ye = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, uf.y)(), {
          gameState: If,
          isUiHidden: bf
        } = (0, af.m)(["gameState", "isUiHidden"]), [Lf, nf] = (0, yf.useState)(Ae.b);
        return (0, Ue.e)(je.l, nf), tf && !bf && "inGame" === If && Lf ? (0, vf.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, vf.jsx)("span", {
            children: ff("controller:gameplayDropStack")
          }), (0, vf.jsx)(Ye, {
            hold: Lf
          })]
        }) : null
      },
      me = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, uf.y)(), {
          gameState: If,
          isUiHidden: bf
        } = (0, af.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Lf
        } = (0, zf.q)(), [nf, Ef] = (0, yf.useState)(Se.e);
        return (0, Ue.e)(je.h, Ef), tf && !bf && "inGame" === If && nf ? (0, vf.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Lf && (0, vf.jsx)(Ke, {
            glyph: (0, sf.h)("attack")
          }), (0, vf.jsx)("span", {
            children: ff("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var he = If(11265),
      ve = If(2439),
      Ne = If(3952),
      Ge = If(10697);
    const Ze = ff => ff && !(0, he.d)(ve.d.get("shopInfo")),
      xe = () => {
        const ff = "inGame" === (0, af.m)(["gameState"]).gameState;
        return (0, Ne.i)("shopInfo", (() => {
          (0, Ge.h)(Ze(ff))
        })), (0, yf.useEffect)((() => {
          (0, Ge.h)(Ze(ff))
        }), [ff]), null
      },
      ie = () => {
        const {
          t: ff
        } = (0, ef.B)(), {
          hideButtonHints: tf
        } = (0, zf.q)();
        (0, uf.B)();
        const If = (0, Nt.j)();
        return (0, yf.useEffect)((() => (() => {
          const ff = Df.c.register({
              name: "inventory",
              isActive: EI.isActive,
              onFrame: EI.onFrame,
              onDeactivate: EI.onDeactivate,
              wakePressActs: EI.wakePressActs
            }),
            tf = ff => {
              EI.noteRealPointer(ff), EI.shouldBlockRealPointer(ff) && ff.stopPropagation()
            };
          for (const nf of aI) window.addEventListener(nf, tf, !0);
          const If = (0, Hf.k)((() => {
              "inventory" !== Df.c.getActiveConsumerName() && EI.forgetSurface()
            })),
            bf = ff => {
              const tf = ff.target;
              (0, uf.j)() && (0, gf.j)(tf) && tf.closest(kt) && (0, Hf.j)() && (0, Hf.p)(tf)
            };
          document.addEventListener("focusout", bf, !0);
          const {
            invalidate: ef,
            onScroll: Lf
          } = EI.targets;
          return document.addEventListener("scroll", Lf, !0), window.addEventListener("resize", ef), () => {
            ff(), If();
            for (const ff of aI) window.removeEventListener(ff, tf, !0);
            document.removeEventListener("scroll", Lf, !0), document.removeEventListener("focusout", bf, !0), window.removeEventListener("resize", ef), EI.targets.disconnect()
          }
        })()), []), (0, vf.jsxs)(vf.Fragment, {
          children: [(0, vf.jsx)(xf, {
            placer: EI.ring,
            className: "InventorySlotCursorRing"
          }), If.showing && !tf && (0, vf.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Ff(If).map((tf => {
              let {
                actions: bf,
                labelKey: ef
              } = tf;
              return (0, vf.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [bf.map((ff => (0, vf.jsx)(Ke, {
                  glyph: (0, sf.h)(ff)
                }, ff))), (0, vf.jsx)("span", {
                  children: ff(`controller:${ef}`)
                }), "inventoryDrop" === ef && If.dropStackHold && (0, vf.jsx)(Ye, {
                  hold: If.dropStackHold
                })]
              }, ef)
            }))
          })]
        })
      },
      Me = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      We = ff => Array.from(ff).map((ff => ({
        type: "char",
        char: ff,
        width: 1
      }))),
      qe = function(ff) {
        return {
          type: "command",
          command: ff,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ge = [qe("page", 2), qe("otherPage"), qe("caretLeft"), qe("space", 3), qe("caretRight"), qe("close", 1.5), qe("submit", 1.5)],
      pe = [qe("page", 2), qe("otherPage"), qe("caretLeft"), qe("space", 2), qe("caretRight"), qe("newline"), qe("close", 1.5), qe("submit", 1.5)],
      Fe = [
        [...We("1234567890"), qe("backspace")], We("qwertyuiop/"), We("asdfghjkl'?"), [qe("shift", 2), ...We("zxcvbnm,.")]
      ],
      He = [
        [...We("1234567890"), qe("backspace")], We("!@#$%^&*()/"), We('-_=+[]{};:"'), We("~`|\\<>'\u20ac\xa3,.")
      ],
      fL = {
        letters: Fe,
        accents: [
          [...We("1234567890"), qe("backspace")], We("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), We("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [qe("shift", 2), ...We("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: He
      },
      tL = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      IL = (ff, tf) => "letters" === ff ? tf ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ff ? "symbols" : "accents"
      },
      bL = function(ff, tf) {
        const If = ((ff, tf) => [...fL[ff], tf ? pe : ge])(ff, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === tf) return If;
        const bf = Math.min(2, eL(If[0]) / tf);
        return [Array.from({
          length: tf
        }, ((ff, tf) => ({
          type: "phrase",
          phraseIndex: tf,
          width: bf
        }))), ...If]
      },
      eL = ff => ff.reduce(((ff, tf) => ff + tf.width), 0),
      LL = ff => Math.max(...ff.map(eL)),
      nL = (ff, tf) => {
        const If = ff[tf.row];
        let bf = (LL(ff) - eL(If)) / 2;
        for (let ef = 0; ef < tf.col; ef++) bf += If[ef].width;
        return bf + If[tf.col].width / 2
      },
      EL = (ff, tf, If) => {
        let bf = 0,
          ef = 1 / 0;
        for (let Lf = 0; Lf < ff[tf].length; Lf++) {
          const nf = Math.abs(nL(ff, {
            row: tf,
            col: Lf
          }) - If);
          nf < ef - 1e-9 && (bf = Lf, ef = nf)
        }
        return bf
      },
      aL = (ff, tf) => {
        const If = Math.max(0, Math.min(ff.length - 1, tf.row));
        return {
          row: If,
          col: Math.max(0, Math.min(ff[If].length - 1, tf.col))
        }
      },
      dL = (ff, tf, If) => "once" === ff && tf - If <= 400 ? "caps" : "off" === ff ? "once" : "off",
      cL = (ff, tf) => "once" === ff && (ff => ff.toLowerCase() !== ff.toUpperCase())(tf) ? "off" : ff,
      sL = (ff, tf, If) => {
        if ("symbols" === tf || "off" === If) return ff;
        const bf = ff.toUpperCase();
        return 1 === bf.length ? bf : ff
      };
    var DL = If(11146),
      zL = If(11276);
    const uL = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      XL = ["bs", "nameTag"],
      oL = ff => {
        const tf = ff.target instanceof HTMLTextAreaElement && !XL.includes(ff.kind);
        return bL(ff.page, "chat" === ff.kind ? zL.f.length : 0, tf)
      },
      CL = ff => {
        const tf = ff.getBoundingClientRect(),
          If = window.innerHeight,
          bf = tf.top + tf.height / 2 < If / 2 ? "bottom" : "top",
          ef = "bottom" === bf ? If - tf.bottom - 6 : tf.top - 6;
        return {
          placement: bf,
          maxHeightPx: Math.min(.46 * If, Math.max(.3 * If, ef))
        }
      },
      wL = ff => {
        (0, AI.i)(ff) ? (0, AI.b)().close(): (Ie.noteChosenStop(ff), ff.blur())
      };
    class UL {
      constructor(ff) {
        this.host = ff, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ff, tf) {
        this.phraseTexts = ff, this.phrasesFill = tf
      }
      pressKey(ff) {
        const tf = this.host.getState(),
          If = oL(tf),
          bf = If[ff.row][ff.col];
        this.host.setState({
          ...tf,
          focus: ff,
          preferredX: nL(If, ff)
        }), "char" === bf.type ? this.typeChar(bf.char) : "command" === bf.type ? this.runCommand(bf.command) : this.sendPhrase(bf.phraseIndex)
      }
      runCommand(ff) {
        const tf = this.host.getState();
        switch (ff) {
          case "backspace":
            (0, gf.e)(tf.target);
            break;
          case "space":
            (0, gf.i)(tf.target, " ");
            break;
          case "newline":
            (0, gf.i)(tf.target, "\n");
            break;
          case "caretLeft":
            (0, gf.k)(tf.target, -1);
            break;
          case "caretRight":
            (0, gf.k)(tf.target, 1);
            break;
          case "shift": {
            const ff = performance.now();
            this.host.setState({
              ...tf,
              shift: dL(tf.shift, ff, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ff;
            break
          }
          case "page":
          case "otherPage": {
            const If = IL(tf.page, tf.accentsFirst)[ff];
            this.host.setState({
              ...tf,
              page: If,
              focus: aL(oL({
                ...tf,
                page: If
              }), tf.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, AI.i)(tf.target) && (0, AI.b)().selectNextChannel()
        }
      }
      submit() {
        var ff, tf;
        const {
          target: If
        } = this.host.getState();
        this.host.hide(), (0, AI.i)(If) ? (0, AI.b)().submit() : (Ie.noteChosenStop(If), null === (ff = (tf = (0, AI.f)(If)).submit) || void 0 === ff || ff.call(tf), document.activeElement === If && If.blur())
      }
      close() {
        const {
          target: ff
        } = this.host.getState();
        this.host.hide(), wL(ff)
      }
      typeChar(ff) {
        const {
          target: tf,
          page: If,
          shift: bf
        } = this.host.getState();
        (0, gf.i)(tf, sL(ff, If, bf)), this.host.setState({
          ...this.host.getState(),
          shift: cL(bf, ff)
        })
      }
      sendPhrase(ff) {
        if (this.phrasesFill) {
          const {
            target: tf
          } = this.host.getState(), If = this.phraseTexts[ff];
          If && (tf.setSelectionRange(0, tf.value.length), (0, gf.i)(tf, If))
        } else zL.h.claim(performance.now()) && (this.host.hide(), (0, AI.b)().sendLine(this.phraseTexts[ff]))
      }
    }
    var JL = If(11169);
    const rL = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      TL = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class OL {
      constructor(ff, tf) {
        this.host = ff, this.editor = tf, this.lastDirection = null, this.navRepeat = new Xf.b((0, of.c)(rL)), this.commandRepeats = new Map(Me.filter((ff => {
          let {
            repeats: tf
          } = ff;
          return tf
        })).map((ff => {
          let {
            command: tf
          } = ff;
          return [tf, (0, of.c)(TL)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ff of this.commandRepeats.values()) ff.reset()
      }
      onVisibleFrame(ff) {
        const tf = performance.now();
        for (const {
            command: ef,
            action: Lf
          }
          of Me) {
          const If = (0, sf.h)(Lf),
            bf = this.commandRepeats.get(ef);
          if ((bf ? bf.update(ff.isHeld(If), tf) : ff.wasPressed(If)) && (this.editor.runCommand(ef), !this.host.getState().visible)) return
        }
        if (ff.wasPressed((0, sf.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const If = this.readNavDirection(ff);
        this.lastDirection = If;
        const bf = this.navRepeat.update(If, tf);
        bf && this.navigate(bf)
      }
      onHiddenFrame(ff, tf) {
        var If;
        if (ff.wasPressed((0, sf.h)("keyboardClose"))) return void wL(tf);
        const bf = (0, sf.h)("keyboardType");
        if (ff.wasPressed(bf)) return Df.c.consumeButton(bf), void this.host.open(tf);
        const ef = this.readNavDirection(ff),
          Lf = null !== ef && ef !== this.lastDirection;
        if (this.lastDirection = ef, !Lf || (0, AI.i)(tf)) return;
        const nf = (null === (If = zb()) || void 0 === If ? void 0 : If.root.contains(tf)) || null !== tf.closest(".EntireInventoryWrapper");
        wL(tf), nf && Df.c.handOffHeldInput()
      }
      navigate(ff) {
        const tf = this.host.getState();
        if ("Up" === ff && 0 === tf.focus.row && "chat" === tf.kind) return (0, AI.b)().stepHistory(), void this.host.setState({
          ...tf
        });
        const If = ((ff, tf, If, bf) => {
          if ("Left" === If || "Right" === If) {
            const bf = ff[tf.row].length,
              ef = (tf.col + ("Right" === If ? 1 : -1) + bf) % bf,
              Lf = {
                row: tf.row,
                col: ef
              };
            return {
              pos: Lf,
              preferredX: nL(ff, Lf)
            }
          }
          const ef = (tf.row + ("Down" === If ? 1 : -1) + ff.length) % ff.length;
          return {
            pos: {
              row: ef,
              col: EL(ff, ef, bf)
            },
            preferredX: bf
          }
        })(oL(tf), tf.focus, ff, tf.preferredX);
        this.host.setState({
          ...tf,
          focus: If.pos,
          preferredX: If.preferredX
        })
      }
      readNavDirection(ff) {
        for (const tf of Xf.F)
          if (ff.isHeld(tf)) return tf;
        return (0, Xf.ob)((0, Xf.j)(ff.leftStick, (0, zf.g)().moveDeadzone))
      }
    }
    const kL = ["Up", "Down", "Left", "Right"],
      KL = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const lL = new class {
      constructor() {
        this.state = uL, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new UL(this), this.padInput = new OL(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ff) {
        const tf = ff.visible !== this.state.visible;
        this.state = ff;
        for (const If of this.listeners) If();
        tf && df.f.Os(JL.d, ff.visible)
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      install() {
        const ff = Df.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, gf.j)(document.activeElement),
            onFrame: ff => {
              this.onFrame(ff)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ff => kL.includes(ff) || !this.state.visible && ff === (0, sf.h)("keyboardType")
          }),
          tf = ff => {
            const tf = ff.target;
            (0, gf.j)(tf) && (tf === this.pendingChatInput || (0, uf.j)() ? this.open(tf) : this.state.visible && tf !== this.state.target && (this.ownedField = null, this.hide()))
          },
          If = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          bf = ff => {
            ff.isTrusted && this.state.visible && (ff => !ff.repeat && !KL.has(ff.key) && !(0, DL.c)(ff.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ff.key))(ff) && this.hide()
          },
          ef = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...CL(this.state.target)
            })
          };
        document.addEventListener("focusin", tf, !0), document.addEventListener("focusout", If, !0), window.addEventListener("keydown", bf, !0), window.addEventListener("resize", ef);
        const Lf = df.f.subscribe(je.c, (() => {
            this.openChat()
          })),
          nf = df.f.subscribe(JL.f, (ff => {
            this.openForField(ff)
          }));
        return () => {
          ff(), document.removeEventListener("focusin", tf, !0), document.removeEventListener("focusout", If, !0), window.removeEventListener("keydown", bf, !0), window.removeEventListener("resize", ef), df.f.unsubscribe(Lf), df.f.unsubscribe(nf), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ff = (0, AI.b)();
        ff ? document.activeElement !== ff.input ? (this.clearPendingChat(), this.pendingChatInput = ff.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ff.open()) : this.open(ff.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ff) {
        (0, gf.j)(ff) ? (document.activeElement !== ff && ff.focus(), document.activeElement === ff && this.open(ff)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ff)
      }
      open(ff) {
        var tf;
        if (this.clearPendingChat(), this.ownedField = ff, this.state.visible && this.state.target === ff) return;
        this.restoreInputMode(), (0, gf.o)(ff), this.savedInputMode = ff.getAttribute("inputmode"), ff.setAttribute("inputmode", "none");
        const If = {
          ...uL,
          visible: !0,
          target: ff,
          kind: (0, AI.i)(ff) ? "chat" : null !== (tf = (0, AI.f)(ff).kind) && void 0 !== tf ? tf : null,
          accentsFirst: (bf = Je.f.get().getCurrentLanguageCode(), tL.has(bf)),
          ...CL(ff)
        };
        var bf;
        const ef = oL(If),
          Lf = ((ff, tf) => {
            for (let If = 0; If < ff.length; If++) {
              const bf = ff[If].findIndex((ff => "char" === ff.type && ff.char === tf));
              if (-1 !== bf) return {
                row: If,
                col: bf
              }
            }
            return null
          })(ef, "q");
        this.padInput.reset(), this.setState({
          ...If,
          focus: Lf,
          preferredX: nL(ef, Lf)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(uL))
      }
      onFrame(ff) {
        if (this.releaseLostField()) return;
        const tf = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ff) : (0, gf.j)(tf) && this.padInput.onHiddenFrame(ff, tf)
      }
      releaseLostField() {
        const ff = this.ownedField;
        return !(null === ff || ff.isConnected && document.activeElement === ff) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ff
        } = this.state;
        ff && (null === this.savedInputMode ? ff.removeAttribute("inputmode") : ff.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var BL = If(11282),
      QL = If(5053);
    const YL = new Map(Me.map((ff => {
        let {
          command: tf,
          action: If
        } = ff;
        return [tf, If]
      }))),
      AL = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      SL = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        bs: "controller:keyboardTargetBookTitle"
      },
      VL = ff => {
        const tf = (() => {
          const [, ff] = (0, yf.useReducer)((ff => ff + 1), 0);
          return ff
        })();
        (0, yf.useEffect)((() => {
          if (!ff) return;
          const If = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const ef of If) ff.addEventListener(ef, tf);
          document.addEventListener("selectionchange", tf);
          const bf = new MutationObserver(tf);
          return bf.observe(ff, {
            attributeFilter: ["placeholder"]
          }), () => {
            bf.disconnect();
            for (const bf of If) ff.removeEventListener(bf, tf);
            document.removeEventListener("selectionchange", tf)
          }
        }), [ff, tf])
      },
      jL = ff => {
        ff.preventDefault()
      },
      RL = ff => {
        "mouse" !== ff.pointerType && ff.preventDefault()
      },
      PL = () => {
        var ff;
        const {
          t: tf
        } = (0, ef.B)(), If = (() => {
          const [ff, tf] = (0, yf.useState)(lL.getState());
          return (0, yf.useEffect)((() => lL.subscribe((() => {
            tf(lL.getState())
          }))), []), ff
        })(), bf = (0, uf.y)(), Lf = (0, yf.useRef)(null);
        (0, zf.q)(), (0, uf.B)(), (0, yf.useEffect)((() => {
          const ff = lL.install(),
            tf = null;
          return () => {
            ff(), null === tf || void 0 === tf || tf()
          }
        }), []);
        const nf = (0, BL.q)(),
          Ef = If.visible && "chat" === If.kind ? If.target : null;
        VL(Ef);
        const af = null !== (ff = null === Ef || void 0 === Ef ? void 0 : Ef.value) && void 0 !== ff ? ff : "",
          df = (0, zL.b)(af, af.startsWith("/") ? (0, QL.e)() : [], zL.f.length),
          Df = af.startsWith("/"),
          Xf = Df ? zL.f.map(((ff, tf) => {
            var If;
            return null !== (If = df[tf]) && void 0 !== If ? If : ""
          })) : nf;
        if ((0, yf.useEffect)((() => {
            lL.editor.setPhraseRow(Xf, Df)
          })), (0, yf.useEffect)((() => {
            const ff = Lf.current;
            if (ff) return ff.addEventListener("touchstart", jL, {
              passive: !1
            }), () => {
              ff.removeEventListener("touchstart", jL)
            }
          }), [If.visible]), !If.visible) return null;
        const of = oL(If), Cf = LL(of), wf = ff => "char" === ff.type ? sL(ff.char, If.page, If.shift) : "phrase" === ff.type ? Xf[ff.phraseIndex] : (ff => {
          switch (ff) {
            case "backspace":
              return "\u232b";
            case "shift":
              return "caps" === If.shift ? "\u21ea" : "\u21e7";
            case "page":
            case "otherPage":
              return AL[IL(If.page, If.accentsFirst)[ff]];
            case "space":
              return tf("controller:keyboardSpace");
            case "caretLeft":
              return "\u2190";
            case "caretRight":
              return "\u2192";
            case "newline":
              return "\u21b5";
            case "submit":
              return tf("chat" === If.kind ? "controller:keyboardSend" : "controller:keyboardDone");
            case "close":
              return "\u2715";
            case "channel":
              return "\u21c4"
          }
        })(ff.command), Uf = ff => {
          lL.editor.pressKey(ff)
        };
        return (0, vf.jsxs)("div", {
          ref: Lf,
          className: hf()(AI.n, "top" === If.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: If.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": of.length,
            "--pad-keyboard-height": `${If.maxHeightPx}px`
          },
          onPointerDown: RL,
          onMouseDown: jL,
          children: [(0, vf.jsx)(yL, {
            target: If.target,
            label: If.kind ? tf(SL[If.kind]) : If.target.placeholder || tf("controller:keyboardTargetText")
          }), (0, vf.jsx)("div", {
            className: "PadKeyboardRows",
            children: of.map(((ff, tf) => (0, vf.jsx)("div", {
              className: hf()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ff[0].type
              }),
              children: ff.map(((ff, ef) => {
                const Lf = bf && If.focus.row === tf && If.focus.col === ef,
                  nf = "command" === ff.type ? YL.get(ff.command) : void 0;
                return (0, vf.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ff.width / Cf * 100 + "%"
                  },
                  children: (0, vf.jsxs)("div", {
                    className: hf()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Lf,
                      PadKeyboardKeyCommand: "command" === ff.type,
                      PadKeyboardKeyPhrase: "phrase" === ff.type,
                      PadKeyboardKeyActive: "command" === ff.type && "shift" === ff.command && "off" !== If.shift,
                      PadKeyboardKeySubmit: "command" === ff.type && "submit" === ff.command
                    }),
                    role: "button",
                    onClick: () => {
                      Uf({
                        row: tf,
                        col: ef
                      })
                    },
                    onTouchEnd: ff => {
                      var If, bf;
                      ff.preventDefault(), If = ff.changedTouches[0], bf = ff.currentTarget.getBoundingClientRect(), If && If.clientX >= bf.left && If.clientX <= bf.right && If.clientY >= bf.top && If.clientY <= bf.bottom && Uf({
                        row: tf,
                        col: ef
                      })
                    },
                    children: [(0, vf.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: wf(ff)
                    }), bf && nf && (0, vf.jsx)(Ke, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, sf.h)(nf)
                    })]
                  })
                }, ef)
              }))
            }, tf)))
          })]
        })
      },
      yL = ff => {
        let {
          target: tf,
          label: If
        } = ff;
        VL(tf);
        const bf = (0, yf.useRef)(null),
          ef = (0, yf.useRef)(null),
          Lf = tf instanceof HTMLTextAreaElement;
        (0, yf.useLayoutEffect)((() => {
          const ff = bf.current,
            tf = ef.current;
          Lf ? ff.scrollTop = tf.offsetTop - ff.clientHeight / 2 : ff.scrollLeft = tf.offsetLeft - ff.clientWidth / 2
        }));
        const {
          value: nf,
          start: Ef,
          end: af
        } = (0, gf.q)(tf), df = "password" === tf.type ? "\u2022".repeat(nf.length) : nf;
        return (0, vf.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, vf.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: If
          }), (0, vf.jsxs)("div", {
            ref: bf,
            className: hf()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Lf
            }),
            children: [(0, vf.jsx)("span", {
              children: df.slice(0, Ef)
            }), (0, vf.jsx)("span", {
              ref: ef,
              className: "PadKeyboardCaret"
            }), Ef !== af && (0, vf.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: df.slice(Ef, af)
            }), (0, vf.jsx)("span", {
              children: df.slice(af)
            }), 0 === df.length && tf.placeholder && tf.placeholder !== If && (0, vf.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: tf.placeholder
            })]
          })]
        })
      };
    var mL = If(1708),
      hL = If(5734);
    const vL = function() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return tf.map(sf.h)
      },
      NL = (ff, tf) => {
        const If = WI(ff);
        return If ? [{
          glyphs: [If],
          labelKey: tf
        }] : []
      },
      GL = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      ZL = "--pad-hint-bar-clearance",
      xL = "[data-pad-hint-bar-avoid]",
      iL = ff => {
        const tf = [];
        for (const If of ff)(0, ft.n)(If) && tf.push(If.getBoundingClientRect());
        return tf
      },
      ML = ff => {
        if (!ff) return null;
        const tf = zb(),
          If = tf ? iL(((ff, tf) => {
            const If = ff.closest(xL);
            return If ? [If] : ("popup" === tf ? document : ff).querySelectorAll(xL)
          })(tf.root, tf.layer.kind)) : [],
          bf = !tf || tf.root.hasAttribute("data-pad-shows-hud");
        if (((0, hL.j)(null === tf || void 0 === tf ? void 0 : tf.layer.kind, (0, hL.k)()) || bf) && If.push(...iL(document.querySelectorAll(GL.join(",")))), 0 === If.length) return null;
        const {
          width: ef,
          height: Lf
        } = ff.getBoundingClientRect(), nf = window.innerHeight - 8, Ef = (0, hL.p)(nf, {
          width: ef,
          height: Lf
        }, window.innerWidth / 2, If, 8);
        return Ef === nf ? null : Math.round(window.innerHeight - Ef)
      },
      WL = ff => {
        const tf = document.documentElement.style,
          If = ff ? `${Math.round(window.innerHeight-ff.getBoundingClientRect().top)}px` : "";
        tf.getPropertyValue(ZL) !== If && (If ? tf.setProperty(ZL, If) : tf.removeProperty(ZL))
      },
      qL = () => {
        const {
          t: ff
        } = (0, ef.B)(), {
          hideButtonHints: tf
        } = (0, zf.q)(), If = (0, uf.y)(), [bf, Lf] = (0, yf.useState)(!1), [nf, df] = (0, yf.useState)([]), [of, Cf] = (0, yf.useState)(null), wf = (0, yf.useRef)(null), Uf = (0, yf.useRef)(null);
        (0, Ue.e)(JL.d, (ff => {
          Lf(ff)
        })), (0, Ue.e)(hL.l, (() => {
          var ff;
          null === (ff = Uf.current) || void 0 === ff || ff.call(Uf)
        }));
        const Jf = If && !tf && !bf;
        return (0, yf.useEffect)((() => {
          if (!Jf) return;
          let ff = null;
          const tf = () => {
            const tf = (() => {
                var ff;
                const tf = Df.c.getActiveConsumerName(),
                  If = (0, hL.i)();
                if (If) {
                  const ff = (0, sf.h)(If),
                    tf = "emoteWheel" === If && "wheel" === (0, zf.g)().emoteButton || !(0, Xf.P)(Df.c.getLastFrame().values, ff) ? {
                      glyphs: vL("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ff],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, sf.s)(ff)],
                    labelKey: "controller:wheelChoose"
                  }, tf, {
                    glyphs: vL("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const bf = zb();
                if (!bf || "focus" !== tf && "cursor" !== tf) return (0, hL.e)(sf.h);
                const ef = [],
                  Lf = {
                    glyphs: vL("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  nf = (0, Mf.A)(bf.root),
                  Ef = nf ? !(0, ft.u)(nf) : Boolean(bf.layer.close),
                  df = !nf && bf.layer.closeLabelKey ? bf.layer.closeLabelKey : Lf.labelKey,
                  uf = Ef ? [{
                    ...Lf,
                    labelKey: df
                  }] : [],
                  of = jI(bf.layer.kind) ? [{
                    glyphs: vL("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === tf) return ef.push({
                  glyphs: vL("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), ef.push({
                  glyphs: vL("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), ef.push(...uf), ef.push(...of), ef.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Qb() && ef.push({
                  glyphs: vL("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), ef;
                const Cf = Ie.getFocused();
                Cf && (0, jb.b)(Cf) ? ef.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Cf && (0, Mf.G)(Cf) ? ef.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : ef.push({
                  glyphs: vL("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const wf = Cf ? null === (ff = XI(Cf)) || void 0 === ff ? void 0 : ff.dataset.padSecondary : void 0;
                wf && ef.push({
                  glyphs: vL("menuSecondary"),
                  labelKey: wf
                }), ef.push(...null !== Cf && void 0 !== Cf && Cf.closest("[data-pad-friends-column]") ? [Lf] : uf), ef.push(...of);
                const Uf = "home" === bf.layer.kind;
                pI(bf.root) || !hI(bf.root) && !FI(bf) ? Uf && ef.push({
                  glyphs: vL("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : ef.push({
                  glyphs: vL("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), Uf && (ef.push(...NL("inventory", "controller:menusFriends")), wf || ef.push({
                  glyphs: vL("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), ef.push(...NL("pause", "controller:menusSettings")), ef.push(...NL("leaderboard", "controller:menusNotifications")));
                const Jf = af.c.get("openEverythingMenuName");
                return "inGame" === af.c.get("gameState") && "popup" !== bf.layer.kind && null !== Jf && ((0, sI.i)(Jf) ? ef.push(...NL("leaderboard", "controller:menusClose")) : Jf !== cI.r.LOBBY_LEADERBOARD && ef.push(...NL("leaderboard", "controller:menusLobby"))), ef.push({
                  glyphs: vL("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), ef
              })(),
              If = ML(wf.current),
              bf = ((ff, tf) => `${ff.map((ff=>`${ff.glyphs.join("+")}:${ff.labelKey}`)).join("|")}@${tf}`)(tf, If);
            bf !== ff && (ff = bf, (0, Ef.unstable_batchedUpdates)((() => {
              df(tf), Cf(If)
            }))), WL(wf.current)
          };
          tf(), Uf.current = tf;
          const If = requestAnimationFrame(tf),
            bf = setInterval(tf, 150);
          return () => {
            Uf.current = null, cancelAnimationFrame(If), clearInterval(bf), WL(null)
          }
        }), [Jf]), (0, yf.useLayoutEffect)((() => {
          if (!Jf) return;
          if (0 === nf.length) return void WL(null);
          const ff = ML(wf.current);
          ff === of ? WL(wf.current) : Cf(ff)
        }), [Jf, nf, of]), Jf && 0 !== nf.length ? (0, vf.jsx)("div", {
          ref: wf,
          className: "PadButtonHintBar SmallTextBold",
          style: null === of ? void 0 : {
            bottom: of
          },
          "aria-hidden": !0,
          children: nf.map((tf => (0, vf.jsxs)("div", {
            className: "PadButtonHint",
            children: [tf.glyphs.map((ff => (0, vf.jsx)(Ke, {
              glyph: ff,
              className: "PadButtonHintGlyph"
            }, ff))), (0, vf.jsx)("span", {
              children: ff(tf.labelKey)
            })]
          }, tf.labelKey)))
        }) : null
      };
    var gL = If(2149);
    const pL = [ft.c, "label", "[data-pad-slider]"].join(","),
      FL = "data-pad-cursor-probe",
      HL = ff => {
        var tf;
        const If = (ff => {
          const tf = [];
          for (let bf = ff; bf && bf !== document.body && bf !== document.documentElement && (tf.push(bf), !(tf.length > 8)); bf = bf.parentElement);
          const If = document.documentElement.classList.contains(uf.r) ? tf[tf.length - 1] : void 0;
          null === If || void 0 === If || If.setAttribute(FL, "");
          try {
            return tf.map((ff => ({
              element: ff,
              cursor: getComputedStyle(ff).cursor
            })))
          } finally {
            null === If || void 0 === If || If.removeAttribute(FL)
          }
        })(ff);
        if ("pointer" !== (null === (tf = If[0]) || void 0 === tf ? void 0 : tf.cursor)) return null;
        let bf = 0;
        for (; bf + 1 < If.length && "pointer" === If[bf + 1].cursor;) bf++;
        return If[bf].element
      },
      fn = (ff, tf, If, bf) => {
        const ef = bf.root.contains(ff) ? bf.root : null;
        for (let Lf = ff; Lf && Lf !== document.body && Lf !== document.documentElement; Lf = Lf.parentElement) {
          if (Lf instanceof HTMLElement && Bf(Lf, tf) && Vf(Lf, tf, If)) return Lf;
          if (Lf === ef) break
        }
        return "home" === bf.layer.kind || "gamePage" === bf.layer.kind ? ((ff, tf) => {
          const If = document.scrollingElement;
          return If instanceof HTMLElement && ![document.documentElement, document.body].some((tf => {
            const If = getComputedStyle(tf),
              bf = "y" === ff ? If.overflowY : If.overflowX;
            return "hidden" === bf || "clip" === bf
          })) && Vf(If, ff, tf) ? If : null
        })(tf, If) : null
      };
    const tn = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, of.c)(Xf.w), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ff = Df.c.register({
              name: "cursor",
              isActive: () => "cursor" === Yb(),
              onFrame: ff => {
                this.onFrame(ff)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ff => (0, Df.g)(ff) || ff === (0, sf.h)("menuConfirm") && (0, Mf.H)((0, uf.e)())
            }),
            tf = (0, Lb.i)((ff => {
              const tf = ff.getRoot();
              tf && this.layerPoints.delete(tf), tf === this.layerRoot && (this.layerRoot = null)
            })),
            If = df.f.subscribe("appManagerUpdated|activeInputDevice", (ff => {
              "gamepad" !== ff && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ff(), tf(), df.f.unsubscribe(If), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, uf.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Os()
        }
        activate(ff) {
          this.active = !0, this.hidden = !1;
          const tf = Kb();
          !tf || tf.root && tf.root !== ff.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ff), this.jumpTo(tf.point))
        }
        jumpTo(ff) {
          this.state = {
            x: ff.x,
            y: ff.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Os())
        }
        onFrame(ff) {
          const tf = zb();
          if (!tf) return;
          if (this.active || this.activate(tf), this.followPage(tf)) return;
          this.followLayer(tf);
          const If = ff.wokeDevice ? (0, uf.e)() : null;
          if (If && this.jumpTo(If), !(0, uf.j)()) return void this.hide();
          const bf = (0, sf.h)("menuToggleCursor");
          if (ff.wasPressed(bf)) return Df.c.consumeButton(bf), void kb(this.getHandoff(null));
          if (this.handBackToFocus(ff)) return;
          const ef = (0, sf.h)("menuConfirm"),
            Lf = (0, sf.h)("menuSecondary");
          if (ff.wasPressed((0, sf.h)("menuBack"))) return (0, Mf.n)(tf.root) || (0, Mf.f)(tf.root) || ub(), void this.Os();
          if (tb(null, ff, tf)) return ff.wasReleased(ef) && this.press && (this.updateHit(!1), this.updateConfirm(ff, ef)), void this.Os();
          if (document.pointerLockElement) return void this.hide();
          const nf = Ab() ? {
              x: 0,
              y: 0
            } : (ff => {
              const tf = (ff, tf) => (ff ? 1 : 0) - (tf ? 1 : 0);
              return {
                x: tf(ff.isHeld("Right"), ff.isHeld("Left")),
                y: tf(ff.isHeld("Down"), ff.isHeld("Up"))
              }
            })(ff),
            Ef = (0, zf.g)().moveDeadzone,
            af = ((ff, tf) => {
              const If = (0, Xf.j)(ff, rf(tf));
              return Math.hypot(If.x, If.y)
            })(ff.leftStick, Ef) > 0 || 0 !== nf.x || 0 !== nf.y;
          if (this.hidden) {
            const tf = ff.wasPressed(ef),
              If = ff.wasPressed(Lf);
            if (!af && !kf(ff.rightStick) && !tf && !If && !ff.wokeDevice) return void this.Os();
            if (this.hidden = !1, this.updateHit(!1), tf || If) return tf && (this.press = {
              kind: "ignored"
            }, ff.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Os()
          }
          this.movePendingPageStart(af);
          const df = this.getPoint();
          this.state = Of(this.state, {
            stick: ff.leftStick,
            moveDeadzone: Ef,
            dpad: nf,
            dtMs: ff.dtMs,
            cursorSpeedPercent: (0, zf.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const of = this.state.x !== df.x || this.state.y !== df.y, Cf = [ef, Lf].some((tf => ff.wasPressed(tf) || ff.wasReleased(tf)));
          (of || Cf || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(of), this.updateConfirm(ff, ef), this.updateSecondary(ff, Lf), this.updateScroll(ff, tf), this.Os()
        }
        followPage(ff) {
          const tf = "home" === ff.layer.kind || "gamePage" === ff.layer.kind,
            If = this.page;
          if (this.page = tf ? {
              key: (0, Lb.o)(ff.layer),
              root: ff.root
            } : null, !this.page || !If || If.root !== ff.root || If.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ff), "hybrid" === Ob()) return Jb = null, wb = null, rb.lock(), !0;
          const {
            key: bf
          } = this.page;
          return this.pendingPageStart = {
            root: ff.root,
            key: bf,
            returning: Ie.notePageEnteredByCursor(bf),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ff) {
          const tf = this.pendingPageStart;
          if (!tf) return;
          if (ff || tf.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const If = tf.returning ? Ie.recallStop(tf.root, tf.key) : null;
          if (!If && tf.returning && performance.now() - tf.enteredAtMs < 1e3) return;
          const bf = null !== If && void 0 !== If ? If : Ie.pickInitial(tf.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: tf.enteredAtMs
          });
          bf && (this.pendingPageStart = null, this.jumpTo((0, Mf.B)(bf)))
        }
        setLayer(ff) {
          this.layerRoot = ff.root, this.layerOrder = ff.order
        }
        followLayer(ff) {
          var tf;
          if (ff.root === this.layerRoot) return;
          null !== (tf = this.layerRoot) && void 0 !== tf && tf.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const If = this.layerPoints.get(ff.root),
            bf = If && ff.order <= this.layerOrder ? If : Ie.getLayerStartPoint(ff.root);
          this.setLayer(ff), this.jumpTo(bf)
        }
        getHandoff(ff) {
          var tf;
          return {
            point: this.getPoint(),
            element: null !== (tf = this.interactive) && void 0 !== tf ? tf : this.findDraggedSliderNearby(),
            direction: ff
          }
        }
        findDraggedSliderNearby() {
          const ff = this.draggedSlider;
          if (null === ff || void 0 === ff || !ff.isConnected) return null;
          const tf = ff.getBoundingClientRect(),
            {
              y: If
            } = this.getPoint();
          return If >= tf.top - 40 && If <= tf.bottom + 40 ? ff : null
        }
        handBackToFocus(ff) {
          if (!Ab()) return !1;
          const tf = Xf.F.find((tf => ff.wasPressed(tf)));
          return !!tf && (If = this.getHandoff(tf), Jb = ob(If), wb = null, rb.lock(), Df.c.handOffHeldInput(), !0);
          var If
        }
        getAssistContext() {
          const ff = this.interactive;
          if (null === ff || void 0 === ff || !ff.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const tf = ff.getBoundingClientRect();
          if (tf.width > .4 * window.innerWidth || tf.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const If = (0, zf.g)().cursorMagnetism && !(0, gL.e)(ff) && !ff.closest("[data-pad-slider]"),
            bf = this.magnet && this.magnet !== ff && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : tf;
          return {
            overInteractive: !0,
            magnetTarget: If ? {
              x: bf.left + bf.width / 2,
              y: bf.top + bf.height / 2
            } : null
          }
        }
        updateHit(ff) {
          this.lastHitTestMs = performance.now();
          const tf = this.getPoint(),
            If = document.elementFromPoint(tf.x, tf.y),
            bf = If && !(0, wf.m)(If) && (ff => {
              var tf;
              const If = zb();
              return !(If && !If.root.contains(ff) && !ff.closest(".tooltip-container")) || !(null !== (tf = document.getElementById("root")) && void 0 !== tf && tf.contains(ff))
            })(If) ? If : null;
          if (bf !== this.hit) return (0, Mf.s)(this.hit, bf, tf), this.hit = bf, void this.setInteractive(bf ? (ff => {
            const tf = ff.closest(pL);
            if (tf) {
              var If, bf;
              const ff = null !== (If = null === (bf = tf.parentElement) || void 0 === bf ? void 0 : bf.closest("[data-pad-focusable]")) && void 0 !== If ? If : tf;
              return (0, ft.u)(ff) ? {
                element: null,
                magnet: null
              } : {
                element: ff,
                magnet: tf
              }
            }
            const ef = HL(ff);
            return {
              element: ef,
              magnet: ef
            }
          })(bf) : {
            element: null,
            magnet: null
          });
          ff && bf && (0, Mf.s)(bf, bf, tf)
        }
        setInteractive(ff) {
          let {
            element: tf,
            magnet: If
          } = ff;
          this.interactive = tf, this.magnet = If
        }
        clearHover() {
          this.hit && (0, Mf.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ff = this.hit;
          if (!ff || (0, Mf.G)(ff)) return {
            kind: "ignored"
          };
          const tf = (0, jb.b)(ff),
            If = ff.closest("[data-pad-slider]");
          return tf && If ? {
            kind: "slider",
            slider: If,
            adjuster: tf
          } : ((0, Mf.u)(ff, this.getPoint()), {
            kind: "pointer",
            target: ff
          })
        }
        applySliderFraction(ff) {
          var tf;
          const If = ff.slider.getBoundingClientRect(),
            bf = If.height > If.width,
            ef = null === (tf = ff.slider.querySelector("[data-pad-slider-handle]")) || void 0 === tf ? void 0 : tf.getBoundingClientRect(),
            Lf = ef ? bf ? ef.height : ef.width : 0,
            nf = (bf ? If.height : If.width) - Lf;
          if (nf <= 0) return;
          const Ef = bf ? If.bottom - Lf / 2 - this.state.y : this.state.x - If.left - Lf / 2;
          ff.adjuster.setFraction(Math.max(0, Math.min(1, Ef / nf)))
        }
        updateConfirm(ff, tf) {
          ff.wasPressed(tf) && (this.press = ff.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const If = this.press;
          if (!If) return;
          if (ff.isHeld(tf)) return "slider" === If.kind && this.applySliderFraction(If), void this.updateRepeat();
          this.press = null;
          const bf = this.repeated;
          if (this.endRepeat(), !ff.wasReleased(tf)) return void this.endPressWithoutClick(If);
          const ef = this.getPoint(),
            Lf = this.hit;
          if ("slider" === If.kind && If.adjuster.endDrag(), "pointer" === If.kind) {
            const ff = null !== Lf && void 0 !== Lf ? Lf : If.target.isConnected ? If.target : null;
            ff && (0, Mf.y)(ff, ef);
            const tf = Lf && If.target.isConnected && !bf ? ((ff, tf) => {
              for (let If = ff; If; If = If.parentElement)
                if (If.contains(tf)) return If;
              return null
            })(If.target, Lf) : null;
            tf && (Ie.noteCursorActivation(tf), (0, wf.f)(tf, new MouseEvent("click", (0, Mf.Q)(ef, 0, 0))), (0, Mf.j)(tf), (0, Mf.O)(tf) && (0, Mf.K)(tf))
          }
        }
        beginRepeat() {
          var ff, tf, If;
          const bf = null !== (ff = null === (tf = this.hit) || void 0 === tf ? void 0 : tf.closest("[data-pad-repeat]")) && void 0 !== ff ? ff : null;
          this.repeatStop = bf, this.repeatKey = null !== (If = null === bf || void 0 === bf ? void 0 : bf.getAttribute("data-pad-repeat")) && void 0 !== If ? If : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ff = this.repeatStop;
          if (!ff) return;
          const tf = this.hit;
          ff.isConnected && !(0, ft.u)(ff) && ff.getAttribute("data-pad-repeat") === this.repeatKey && tf && ff.contains(tf) ? ff.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ie.noteCursorActivation(ff), (0, wf.f)(ff, new MouseEvent("click", (0, Mf.Q)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ff) {
          "slider" === ff.kind && ff.adjuster.endDrag(), "pointer" === ff.kind && ff.target.isConnected && (0, Mf.y)(ff.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ff, tf) {
          ff.wasPressed(tf) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ff.isHeld(tf) && (this.secondaryArmed = !1, ff.wasReleased(tf) && this.hit && (0, Mf.r)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ff, tf) {
          const If = Kf(ff.rightStick, ff.dtMs);
          if (0 === If.x && 0 === If.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + If.x,
            y: this.scrollRemainder.y + If.y
          };
          const bf = Math.trunc(this.scrollRemainder.x),
            ef = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - bf,
            y: this.scrollRemainder.y - ef
          };
          const Lf = this.hit;
          if (!Lf) return;
          let nf = !1;
          if (0 !== ef) {
            const ff = fn(Lf, "y", ef > 0 ? 1 : -1, tf);
            ff && (ff.scrollBy({
              top: ef,
              behavior: "instant"
            }), nf = !0)
          }
          if (0 !== bf) {
            const ff = fn(Lf, "x", bf > 0 ? 1 : -1, tf);
            ff && (ff.scrollBy({
              left: bf,
              behavior: "instant"
            }), nf = !0)
          }
          nf && (this.lastHitTestMs = -1 / 0)
        }
        Os() {
          qf.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      In = () => {
        const ff = (0, yf.useMemo)((() => new Zf), []),
          tf = (0, uf.y)();
        return (0, yf.useEffect)((() => {
          if (!tf) return;
          let If = 0,
            bf = {
              of: null,
              atMs: 0,
              list: []
            };
          const ef = document.getElementsByClassName(Sb),
            Lf = ff => {
              for (const tf of [...ef]) tf !== ff && tf.classList.remove(Sb)
            },
            nf = () => {
              var tf;
              If = requestAnimationFrame(nf);
              const ef = (() => {
                const ff = Ie.getFocused();
                if (Ie.isActive() && null !== ff && void 0 !== ff && ff.isConnected) return ff;
                const tf = tn.getHighlighted();
                return null !== tf && void 0 !== tf && tf.isConnected ? tf : null
              })();
              Lf(ef), ef && !ef.classList.contains(Sb) && ef.classList.add(Sb);
              const Ef = null !== (tf = null === ef || void 0 === ef ? void 0 : ef.closest("[data-pad-reticle-box]")) && void 0 !== tf ? tf : ef;
              ff.show(Ef ? ((ff, tf) => {
                let If = ff.left,
                  bf = ff.top,
                  ef = ff.right,
                  Lf = ff.bottom;
                for (const nf of tf) {
                  if (!nf) continue;
                  const ff = Rf(nf);
                  If = Math.max(If, ff.left), bf = Math.max(bf, ff.top), ef = Math.min(ef, ff.right), Lf = Math.min(Lf, ff.bottom)
                }
                return ef <= If || Lf <= bf ? null : {
                  left: If,
                  top: bf,
                  width: ef - If,
                  height: Lf - bf
                }
              })(Ef.getBoundingClientRect(), (ff => {
                const tf = performance.now();
                return (bf.of !== ff || tf - bf.atMs > 500) && (bf = {
                  of: ff,
                  atMs: tf,
                  list: [Qf(ff, "y"), Qf(ff, "x")]
                }), bf.list
              })(Ef)) : null)
            };
          return If = requestAnimationFrame(nf), () => {
            cancelAnimationFrame(If), Lf(null), ff.hide()
          }
        }), [tf, ff]), (0, vf.jsx)(xf, {
          placer: ff,
          className: "PadFocusRing"
        })
      },
      bn = (ff, tf) => {
        ff.style.transform = `translate3d(${tf.x}px, ${tf.y}px, 0)`, ff.classList.toggle("Visible", tf.visible), ff.classList.toggle("Pressed", tf.pressed)
      },
      en = () => {
        const ff = (0, yf.useRef)(null);
        return (0, yf.useEffect)((() => {
          const tf = qf.subscribe((tf => {
            ff.current && bn(ff.current, tf)
          }));
          return ff.current && bn(ff.current, qf.get()), tf
        }), []), (0, vf.jsx)("div", {
          ref: ff,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, vf.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Ln = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      nn = "PadOverThirdParty",
      En = new Set(Ln.map((ff => ff.id))),
      an = () => {
        const ff = Ln.map((ff => {
            let {
              id: tf,
              find: If,
              startSelectors: bf
            } = ff;
            return (0, Lb.k)({
              id: tf,
              kind: "popup",
              getRoot: () => {
                const ff = If(),
                  tf = ff ? ((ff, tf) => {
                    var If;
                    for (const bf of tf) {
                      const tf = ff.querySelector(bf);
                      if (tf) return tf
                    }
                    return null !== (If = [...ff.querySelectorAll("button")].find((ff => !ff.matches(".fc-cta-consent")))) && void 0 !== If ? If : null
                  })(ff, bf) : null;
                if (ff && tf && !tf.hasAttribute("data-pad-default-focus")) {
                  for (const tf of ff.querySelectorAll("[data-pad-default-focus]")) tf.removeAttribute("data-pad-default-focus");
                  for (const tf of ff.querySelectorAll("[data-pad-hint-bar-avoid]")) tf.removeAttribute("data-pad-hint-bar-avoid");
                  tf.setAttribute("data-pad-default-focus", ""), ((ff, tf) => {
                    let If = ff;
                    for (let bf = ff.parentElement; bf && tf.contains(bf) && !(bf.getBoundingClientRect().height >= window.innerHeight / 2); bf = bf.parentElement) If = bf;
                    return If
                  })(tf, ff).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ff
              },
              close: null,
              memoryKey: null
            })
          })),
          tf = document.documentElement,
          If = nf.h.onFrame((() => {
            const ff = (0, uf.j)() ? zb() : null,
              If = !!ff && (bf = ff.layer, En.has(bf.id));
            var bf;
            tf.classList.contains(nn) !== If && tf.classList.toggle(nn, If)
          }));
        return () => {
          for (const tf of ff) tf();
          If(), tf.classList.remove(nn)
        }
      },
      dn = "PadLargePointer",
      cn = () => {
        (0, yf.useEffect)((() => {
          const ff = (0, wf.k)(document.body),
            tf = Ie.install(),
            If = tn.install(),
            bf = an();
          return () => {
            ff(), tf(), If(), bf()
          }
        }), []);
        const {
          largePointer: ff
        } = (0, zf.q)(), tf = (0, mL.u)() && ff;
        return (0, yf.useEffect)((() => {
          if (tf) return document.documentElement.classList.add(dn), () => {
            document.documentElement.classList.remove(dn)
          }
        }), [tf]), (0, Ef.createPortal)((0, vf.jsxs)(vf.Fragment, {
          children: [(0, vf.jsx)(qL, {}), (0, vf.jsx)(In, {}), (0, vf.jsx)(en, {})]
        }), document.body)
      };
    var sn = If(11290),
      Dn = If(11318),
      zn = If(11299);
    If(11338);
    const un = (ff, tf) => {
        const [If, bf] = (0, yf.useState)(!1), [ef, Lf] = (0, yf.useState)(null), nf = (0, yf.useRef)(null), Ef = (0, yf.useCallback)((ff => {
          nf.current = ff, Lf(ff)
        }), []), af = (0, yf.useCallback)((() => {
          bf(!1), Ef(null)
        }), [Ef]), sf = (0, yf.useCallback)((() => {
          bf(!0)
        }), []), Df = (0, yf.useCallback)(((ff, tf) => {
          Ef((0, zn.D)(ff, tf, nf.current))
        }), [Ef]);
        (0, yf.useLayoutEffect)((() => (tf(If), (0, hL.u)(ff, If), df.f.Os(hL.l), () => {
          tf(!1), (0, hL.u)(ff, !1), df.f.Os(hL.l)
        })), [If, ff, tf]), (0, Ue.e)("appManagerUpdated|activeInputDevice", (ff => {
          "gamepad" !== ff && af()
        })), (0, Ue.e)("appManagerUpdated|gameState", (ff => {
          "inGame" !== ff && af()
        }));
        const zf = () => {
          (0, sI.l)() && af()
        };
        return (0, Ue.e)("appManagerUpdated|openEverythingMenuName", zf), (0, Ue.e)("appManagerUpdated|openInGameMenuName", zf), {
          open: If,
          picked: ef,
          pickedRef: nf,
          show: sf,
          aim: Df,
          close: af
        }
      },
      Xn = ff => {
        let {
          className: tf,
          slotCount: If,
          picked: bf,
          slotLabel: ef,
          renderSlot: Lf,
          centre: nf
        } = ff;
        const Ef = Array.from({
          length: If
        }, ((ff, tf) => tf));
        return (0, vf.jsx)("div", {
          className: hf()("EmoteWheelOverlay PadRadialWheel", tf),
          children: (0, vf.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * zn.r + "rem",
              height: 2 * zn.r + "rem"
            },
            children: [(0, vf.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${zn.m} ${zn.m}`,
              children: [Ef.map((ff => (0, vf.jsx)("path", {
                d: (0, zn.u)(ff, If, zn.f, zn.j, zn.l),
                className: hf()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ff === bf
                }),
                "aria-label": ef(ff)
              }, ff))), (0, vf.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: zn.f,
                cy: zn.f,
                r: zn.l
              }), (0, vf.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: zn.f,
                cy: zn.f,
                r: zn.j
              }), null !== bf && (0, vf.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, zn.u)(bf, If, zn.f, zn.j, zn.l)
              })]
            }), Ef.map((ff => {
              const tf = (0, zn.x)(ff, If);
              return (0, vf.jsx)("div", {
                className: hf()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ff === bf
                }),
                style: {
                  left: `calc(50% + ${zn.e*Math.cos(tf)}rem)`,
                  top: `calc(50% + ${zn.e*Math.sin(tf)}rem)`
                },
                "aria-hidden": !0,
                children: Lf(ff)
              }, ff)
            })), (0, vf.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: nf
            })]
          })
        })
      },
      Cn = zL.f.length,
      wn = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = un("chat", VI.q), If = (0, BL.q)();
        return (0, Ue.e)(VI.m, (() => {
          tf.open || (0, sn.f)() || (0, Dn.r)() || "inGame" !== af.c.get("gameState") || (0, sI.l)() || !(0, AI.b)() || tf.show()
        })), (0, Ue.e)(VI.e, (ff => {
          tf.open && tf.aim(ff, Cn)
        })), (0, Ue.e)(VI.k, (() => {
          var ff;
          if (!tf.open) return;
          const bf = tf.pickedRef.current;
          null !== bf ? zL.h.claim(performance.now()) && (tf.close(), null === (ff = (0, AI.b)()) || void 0 === ff || ff.sendLine(If[bf])) : tf.close()
        })), (0, Ue.e)(VI.i, tf.close), tf.open ? (0, vf.jsx)(Xn, {
          className: "QuickChatWheel",
          slotCount: Cn,
          picked: tf.picked,
          slotLabel: ff => If[ff],
          renderSlot: ff => If[ff],
          centre: null !== tf.picked ? If[tf.picked] : ff("controller:quickChatPick")
        }) : null
      },
      Un = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = un("actionButton", Dn.u), [If, bf] = (0, yf.useState)([]);
        if ((0, Ue.e)(Dn.m, (ff => {
            tf.open || (0, sn.f)() || (0, VI.b)() || "inGame" !== af.c.get("gameState") || (0, sI.l)() || (bf(ff), tf.show())
          })), (0, Ue.e)(Dn.c, (ff => {
            tf.open && tf.aim(ff, If.length)
          })), (0, Ue.e)(Dn.j, (() => {
            if (!tf.open) return;
            const ff = tf.pickedRef.current;
            tf.close(), null !== ff && df.f.Os(Dn.p, If[ff])
          })), (0, Ue.e)(Dn.g, tf.close), !tf.open) return null;
        const Lf = null !== tf.picked ? If[tf.picked] : null;
        return (0, vf.jsx)(Xn, {
          className: "ActionWheel",
          slotCount: If.length,
          picked: tf.picked,
          slotLabel: tf => {
            const bf = If[tf];
            return "reload" === bf.kind ? ff("controller:gameplayReload") : "customButton" === bf.kind ? bf.description || bf.icon : "touchButton" === bf.kind && "string" === typeof bf.label ? bf.label : ""
          },
          renderSlot: ff => (0, vf.jsx)(Be, {
            action: If[ff]
          }),
          centre: Lf ? (0, vf.jsx)(Be, {
            action: Lf
          }) : ff("controller:actionWheelPick")
        })
      };
    var Jn = If(99);
    const rn = () => ((0, yf.useEffect)((() => {
        var ff, tf;
        const If = (0, wf.k)(document.getElementById("root")),
          bf = (0, uf.f)(),
          ef = (() => {
            const ff = [df.f.subscribe(Le.d, (() => {
                de("blockBreak")
              })), df.f.subscribe("damagedByOtherPlayer", (0, ee.h)((() => {
                de("damage")
              }))), df.f.subscribe("yourAttackHit", (0, ee.h)((ff => {
                let {
                  hitSelf: tf
                } = ff;
                tf || de("hit")
              })))],
              tf = nf.h.onActivePadChanged((ff => {
                ff && de("connect")
              }));
            return () => {
              for (const tf of ff) df.f.unsubscribe(tf);
              tf()
            }
          })(),
          Lf = (() => {
            const ff = new Xe({
              getVisitId: ue.getVisitSessionId,
              peekVisitId: ue.peekVisitSessionId,
              readReportedVisitId: () => {
                const ff = ze.m.getItem(oe);
                return "string" === typeof ff ? ff : null
              },
              writeReportedVisitId: ff => {
                ze.m.setItem(oe, ff)
              },
              isPadActive: uf.j,
              getPadFamily: () => {
                var ff, tf;
                return null !== (ff = null === (tf = nf.h.getActivePad()) || void 0 === tf ? void 0 : tf.family) && void 0 !== ff ? ff : null
              },
              canReport: se.isBloxdGa4Ready,
              getInputType: De.e,
              Vs: se.logControllerUsedToGtag
            });
            let tf = 0,
              If = null;
            const bf = ef => {
                null === If && ("notReady" !== ff.check(ef) || null !== If || tf >= 20 || (tf++, If = setTimeout((() => {
                  If = null, bf(!1)
                }), 3e3)))
              },
              ef = df.f.subscribe("appManagerUpdated|activeInputDevice", (() => {
                bf(!0)
              })),
              Lf = (0, ue.onVisitStarted)((() => {
                tf = 0, bf(!0)
              }));
            return () => {
              df.f.unsubscribe(ef), Lf(), null !== If && clearTimeout(If)
            }
          })(),
          Ef = nf.h.onFrame(((ff, tf, If) => {
            const bf = (0, uf.n)(ff, If);
            Df.c.dispatch(ff, tf, bf)
          }));
        let sf = null !== (ff = null === (tf = nf.h.getActivePad()) || void 0 === tf ? void 0 : tf.family) && void 0 !== ff ? ff : null;
        const Xf = nf.h.onActivePadChanged((ff => {
            var tf, If;
            (Df.c.reset(), (0, uf.s)(), df.f.Os(nf.e, ff), (null !== (tf = null === ff || void 0 === ff ? void 0 : ff.family) && void 0 !== tf ? tf : null) !== sf) && (sf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.family) && void 0 !== If ? If : null, df.f.Os(zf.b, (0, zf.g)()));
            !ff && (0, uf.j)() && (0, uf.u)(af.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          of = () => {
            "visible" !== document.visibilityState && Df.c.clear()
          },
          Cf = () => {
            Df.c.clear()
          };
        document.addEventListener("visibilitychange", of), window.addEventListener("blur", Cf), nf.h.start(), (0, ce.i)();
        const Uf = null;
        return () => {
          If(), bf(), ef(), Lf(), Ef(), Xf(), document.removeEventListener("visibilitychange", of), window.removeEventListener("blur", Cf), nf.h.stop(), null === Uf || void 0 === Uf || Uf()
        }
      }), []), (0, vf.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, vf.jsx)(Re, {}), (0, vf.jsx)(xe, {}), (0, vf.jsx)(ie, {}), (0, vf.jsx)(PL, {}), (0, vf.jsx)(cn, {}), (0, vf.jsx)(wn, {}), (0, vf.jsx)(Un, {})]
      })),
      Tn = () => Jn.featureFlags.useControllerSupport ? (0, vf.jsx)(rn, {}) : null;
    var On = If(10683),
      kn = If(11342);
    const Kn = new Set(ce.h),
      Bn = ff => `${kn.j}${(0,zf.k)()}/${ff}`,
      Qn = ff => {
        if (!(0, kn.f)(ff)) return null;
        const [tf, If] = ff.slice(kn.j.length).split("/");
        return (0, On.c)(tf) && Kn.has(If) ? (0, ce.e)(tf, If) : null
      };
    var Yn = If(11346);
    const An = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, uf.y)(), {
          gameState: If,
          isUiHidden: bf
        } = (0, af.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: Lf,
          sneakMode: nf
        } = (0, zf.q)(), [Ef, df] = (0, yf.useState)(Yn.d);
        return (0, Ue.e)(je.t, df), tf && !bf && "inGame" === If && Ef ? (0, vf.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Lf && (0, vf.jsx)(Ke, {
            glyph: (0, sf.h)("toggle" === nf ? "sneak" : "sneakToggle")
          }), (0, vf.jsx)("span", {
            children: ff("controller:gameplaySneaking")
          })]
        }) : null
      },
      Sn = 12,
      Vn = ff => {
        let {
          trigger: tf,
          className: If,
          children: bf
        } = ff;
        const ef = (0, yf.useRef)(null);
        return (0, yf.useEffect)((() => {
          let ff = 0;
          const If = Qf(tf, "y"),
            bf = () => {
              ff = requestAnimationFrame(bf);
              const Lf = ef.current;
              if (!Lf || null === tf || void 0 === tf || !tf.isConnected) return;
              const {
                left: nf,
                top: Ef
              } = function(ff, tf, If) {
                let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Lf = ff.left + ff.width / 2,
                  nf = Math.max(Sn, If.width - Sn - tf.width),
                  Ef = Math.min(Math.max(Lf - tf.width / 2, Sn), nf),
                  af = If.height - bf;
                let df = 0,
                  sf = af;
                if (ef) {
                  const ff = Math.max(0, ef.top),
                    bf = Math.min(af, ef.bottom);
                  bf - ff >= Math.max(If.height / 2, tf.height + 24) && (df = ff, sf = bf)
                }
                const Df = ff.top + ff.height / 2 < (df + sf) / 2 ? sf - Sn - tf.height : df + Sn;
                return {
                  left: Ef,
                  top: Math.max(Sn, Df)
                }
              }(tf.getBoundingClientRect(), {
                width: Lf.offsetWidth,
                height: Lf.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(ZL)) || 0, null !== If && void 0 !== If && If.isConnected ? If.getBoundingClientRect() : null);
              Lf.style.transform = `translate3d(${Math.round(nf)}px, ${Math.round(Ef)}px, 0)`, Lf.style.visibility = "visible"
            };
          return bf(), () => {
            cancelAnimationFrame(ff)
          }
        }), [tf]), (0, vf.jsx)("div", {
          ref: ef,
          className: If,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: bf
        })
      };
    var jn = If(1686),
      Rn = If(11350),
      Pn = If(1768),
      yn = If(3990),
      mn = If(11354),
      hn = If(11362);
    const vn = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      Nn = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, uf.y)(), If = (0, Rn.e)(), bf = (0, Ne.j)("_tasks"), Lf = (0, Ne.j)("_availableLeaderboards");
        if (!tf) return null;
        const nf = (ff => {
          let {
            hasShop: tf,
            hasTasksOrLeaderboards: If,
            canInvite: bf
          } = ff;
          const ef = [];
          return tf && ef.push("shop"), If && ef.push("tasks"), bf && ef.push("invite"), ef.push("leave"), ef
        })({
          hasShop: If,
          hasTasksOrLeaderboards: !(!bf && !Lf),
          canInvite: (0, yn.e)()
        });
        return (0, vf.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: nf.map((tf => {
            const {
              icon: If,
              labelKey: bf
            } = vn[tf], ef = "leave" === tf ? Pn.V : Pn.i;
            return (0, vf.jsx)(ef, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ff => {
                  switch (ff) {
                    case "shop":
                      return df.f.Os(hn.o), void af.c.set({
                        openEverythingMenuName: cI.r.SHOP
                      });
                    case "tasks":
                      return void df.f.Os("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, yn.k)();
                    case "leave":
                      (0, mn.e)()
                  }
                })(tf)
              },
              children: (0, vf.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, vf.jsx)(jn.b, {
                  name: If
                }), (0, vf.jsx)("span", {
                  children: ff(bf)
                })]
              })
            }, tf)
          }))
        })
      };
    var Gn = If(2387);
    const Zn = Xf.B,
      xn = ["forward", "backward", "left", "right", "sprint"],
      Mn = ff => ff.ctrlKey || ff.altKey || "Alt" === ff.key || "ArrowUp" === ff.key || "ArrowDown" === ff.key || "Tab" === ff.code || "/" === ff.key || "Slash" === ff.code;
    class Wn {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Xf.cb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ff) {
        this.armed = ff
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || tf ? !ff.repeat && this.swallowedKeys.delete(ff.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ff.code),
          continues: !1
        } : "Escape" === ff.key || ff.repeat && !this.swallowedKeys.has(ff.code) ? {
          swallow: !1,
          continues: !1
        } : If ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ff.code), {
          swallow: !0,
          continues: (0, uf.g)(ff)
        })
      }
      onKeyUp(ff) {
        return this.swallowedKeys.delete(ff.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ef = (0, Xf.t)(ff.values, this.previousHeld),
          Lf = null === If ? -1 : (0, Xf.n)(If),
          nf = Lf >= 0 && ef[Lf] && !this.previousHeld[Lf],
          Ef = ef.some(((ff, tf) => ff && !this.previousHeld[tf] && tf !== Lf)),
          af = Math.hypot(ff.leftStick.x, ff.leftStick.y) >= Zn,
          df = Math.hypot(ff.rightStick.x, ff.rightStick.y) >= Zn,
          sf = af && !this.leftStickWasPressed || df && !this.rightStickWasPressed;
        this.previousHeld = ef, this.leftStickWasPressed = af, this.rightStickWasPressed = df;
        let Df = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Df = !0);
        const zf = !tf && nf && !bf,
          uf = !zf && this.armed && !tf && (Ef || sf);
        return (zf || uf) && (this.consumeNextFrame = !0, this.consumeAfterContinue = uf, Df = !0), {
          continues: uf,
          back: zf,
          consumeHeld: Df
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const qn = new Set([...Gn.m, ...Gn.A]),
      gn = ff => ((ff, tf, If) => {
        const bf = Object.keys(tf).filter((bf => !If.has(bf) && tf[bf].includes(ff)));
        return bf.length > 0 && bf.every((ff => xn.includes(ff)))
      })(ff, Gn.v, qn),
      pn = (ff, tf, If) => {
        const bf = new Wn,
          ef = ff => {
            if (!ff.isTrusted) return;
            const {
              swallow: If,
              continues: ef
            } = bf.onKeyDown(ff, !(0, uf.F)(ff) || (0, be.j)() || (0, sI.l)(), gn(ff.code));
            If && (ff.stopImmediatePropagation(), Mn(ff) && ff.preventDefault()), ef && ((0, uf.u)("keyboardMouse"), tf())
          },
          Lf = ff => {
            ff.isTrusted && bf.onKeyUp(ff) && (ff.stopImmediatePropagation(), Mn(ff) && ff.preventDefault())
          },
          Ef = () => {
            bf.forgetKeys()
          };
        window.addEventListener("keydown", ef, !0), window.addEventListener("keyup", Lf, !0), window.addEventListener("blur", Ef);
        const af = nf.h.onFrame((ff => {
            const ef = Df.c.getActiveConsumerName(),
              Lf = If(),
              nf = Lf ? (0, sf.h)("menuBack") : null,
              Ef = null !== ef && "gameplay" !== ef,
              {
                continues: af,
                back: df,
                consumeHeld: Xf
              } = bf.onPadFrame(ff, Ef, nf, (0, uf.k)(ff));
            if (Xf) {
              const ff = (0, zf.g)().swapSticks ? "right" : "left";
              Df.c.consumeAllHeld(bf.consumeLeavesMoveStick() ? ff : null)
            }
            df ? null === Lf || void 0 === Lf || Lf() : af && tf()
          })),
          df = (0, be.m)(`pressToContinue:${ff}`, (() => bf.blocksGameplay()));
        return {
          setArmed: ff => {
            bf.setArmed(ff)
          },
          dispose: () => {
            window.removeEventListener("keydown", ef, !0), window.removeEventListener("keyup", Lf, !0), window.removeEventListener("blur", Ef), af(), df()
          }
        }
      };
    var Fn = If(8814),
      Hn = If(5737),
      fE = If(5414),
      tE = If(10689);
    const IE = ff => {
        let {
          text: tf
        } = ff;
        return (0, vf.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: tf
        })
      },
      bE = ff => {
        let {
          label: tf,
          hint: If,
          options: bf,
          value: Lf,
          onChange: nf
        } = ff;
        const {
          t: Ef
        } = (0, ef.B)();
        return (0, vf.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vf.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, vf.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, vf.jsx)("div", {
                className: "SliderText",
                children: tf
              }), If && (0, vf.jsx)("div", {
                className: "ControllerSettingsHint",
                children: If
              })]
            }), (0, vf.jsx)(fE.d, {
              options: bf.map((ff => ({
                label: "label" in ff ? ff.label : Ef(ff.labelKey),
                value: ff.value
              }))),
              value: Lf,
              onChange: ff => {
                nf(ff.value)
              }
            })]
          })
        })
      },
      eE = ff => {
        let {
          settingKey: tf,
          label: If,
          range: bf,
          format: ef
        } = ff;
        const Lf = (0, zf.q)();
        return (0, vf.jsx)(Fn.k, {
          name: If,
          min: bf.min,
          max: bf.max,
          step: bf.step,
          padStep: bf.step,
          initValue: Lf[tf],
          format: ef,
          onChange: ff => {
            (0, zf.m)({
              [tf]: (0, tE.t)(ff, bf)
            })
          }
        })
      };
    var LE = If(11364),
      nE = If(11373);
    const EE = ff => ff instanceof DOMException && ("SecurityError" === ff.name || "NotAllowedError" === ff.name),
      aE = ff => {
        const [tf] = [...ff.controllers].sort(((ff, tf) => nE.v[ff] - nE.v[tf]));
        return nE.s[tf]
      },
      dE = ff => {
        (0, LE.b)().allowPhoneMotion().catch((tf => {
          ff && EE(tf) ? ff() : console.warn("Could not enable the motion sensor", tf)
        }))
      },
      cE = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      sE = ff => {
        let {
          status: tf
        } = ff;
        const {
          t: If
        } = (0, ef.B)(), [bf, Lf] = (0, yf.useState)(null), nf = `${tf.controllers.join(",")}|${tf.phoneMotion}`;
        (0, yf.useEffect)((() => {
          Lf(null)
        }), [nf]);
        const Ef = () => {
          (0, LE.b)().connectController().then((ff => {
            Lf(ff > 0 ? "openFailed" : null)
          })).catch((ff => {
            EE(ff) ? Lf("needsClick") : console.warn("Could not connect motion controller", ff)
          }))
        };
        if (tf.hidSupported) {
          let ff = If("controller:settingsGyroConnectHint");
          return "needsClick" === bf ? ff = If("controller:settingsGyroConnectNeedsClick") : "openFailed" === bf ? ff = If("controller:settingsGyroOpenFailed") : tf.controllers.length > 0 && (ff = If("controller:settingsGyroConnected", {
            name: aE(tf)
          })), (0, vf.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, vf.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, vf.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ff
              }), (0, vf.jsx)(Pn.i, {
                onClick: Ef,
                children: If("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === tf.phoneMotion) return (0, vf.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, vf.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === bf && (0, vf.jsx)("div", {
              className: "ControllerSettingsHint",
              children: If("controller:settingsGyroAllowNeedsTap")
            }), (0, vf.jsx)(Pn.i, {
              onClick: () => {
                dE((() => {
                  Lf("needsTap")
                }))
              },
              children: If("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const af = cE[tf.phoneMotion];
        return af ? (0, vf.jsx)("div", {
          className: "ControllerSettingsHint",
          children: If(af)
        }) : null
      },
      DE = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, zf.q)(), If = (0, LE.e)(), bf = (0, uf.B)(), Lf = !If.hidSupported && If.phoneSupported && !If.padConnected, nf = (If.hidSupported || If.phoneSupported) && !Lf, Ef = (0, sf.h)("pause");
        return (0, vf.jsxs)(vf.Fragment, {
          children: [(0, vf.jsx)(IE, {
            text: ff("controller:settingsGyro")
          }), Lf && (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ff("controller:settingsGyroPhoneNeedsController")
          }), !nf && !Lf && (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ff(If.hidBlocked || If.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), nf && (0, vf.jsx)(Fn.e, {
            label: ff(If.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: tf.gyroAiming,
            onClick: ff => {
              var tf, If;
              (0, zf.m)({
                gyroAiming: ff
              });
              const bf = null === (tf = null === (If = navigator.userActivation) || void 0 === If ? void 0 : If.isActive) || void 0 === tf || tf;
              if (!ff || !bf) return;
              const ef = (0, LE.b)(),
                Lf = ef.getStatus();
              Lf.hidSupported ? ef.connectControllerIfNoneGranted().catch((ff => {
                console.warn("Motion controller picker unavailable", ff)
              })) : "needsPermission" === Lf.phoneMotion && dE()
            },
            circleInfoText: ff(If.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), nf && If.hidSupported && (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ff("controller:settingsGyroSteamHint")
          }), nf && tf.gyroAiming && (0, vf.jsxs)(vf.Fragment, {
            children: [(0, vf.jsx)(sE, {
              status: If
            }), (0, vf.jsx)(eE, {
              settingKey: "gyroSensitivity",
              label: ff("controller:settingsGyroSensitivity"),
              range: tE.M,
              format: tE.H
            }), (0, vf.jsx)(bE, {
              label: ff("controller:settingsGyroActivation"),
              hint: "aiming" === tf.gyroActivation && (0, vf.jsx)(Hn.d, {
                text: ff("controller:settingsGyroAimingHint", {
                  button: Hn.h
                }),
                glyph: (0, sf.h)("use")
              }),
              options: tE.L,
              value: tf.gyroActivation,
              onChange: ff => {
                (0, zf.m)({
                  gyroActivation: ff
                })
              }
            }), "button" === tf.gyroActivation && (0, vf.jsx)(bE, {
              label: ff("controller:settingsGyroButton"),
              hint: ff("controller:settingsGyroButtonHint"),
              options: tE.r.filter((ff => ff !== Ef || ff === tf.gyroButton)).map((ff => ({
                label: ke(bf, ff),
                value: ff
              }))),
              value: tf.gyroButton,
              onChange: ff => {
                (0, zf.m)({
                  gyroButton: ff
                })
              }
            })]
          })]
        })
      };
    var zE = If(1990);
    const uE = () => {
      const {
        t: ff
      } = (0, ef.B)(), tf = (0, zf.q)(), If = (0, uf.B)();
      return (0, vf.jsxs)(vf.Fragment, {
        children: [(0, vf.jsx)(IE, {
          text: ff("controller:settingsAccessibility")
        }), (0, vf.jsx)(Fn.e, {
          label: ff("controller:settingsSwapConfirmBack"),
          checked: (0, sf.E)(tf.swapConfirmBack, If),
          onClick: ff => {
            (0, zf.m)({
              swapConfirmBack: ff === (0, sf.E)(null, If) ? null : ff
            }), zE.j.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ff("controller:settingsSwapConfirmBackInfo")
        }), (0, vf.jsx)(bE, {
          label: ff("controller:settingsButtonRepeat"),
          hint: ff("controller:settingsButtonRepeatHint"),
          options: tE.p,
          value: tf.buttonRepeat,
          onChange: ff => {
            (0, zf.m)({
              buttonRepeat: ff
            })
          }
        }), (0, vf.jsx)(bE, {
          label: ff("controller:settingsTapHoldTime"),
          hint: ff("controller:settingsTapHoldTimeHint"),
          options: tE.jb,
          value: tf.tapHoldTime,
          onChange: ff => {
            (0, zf.m)({
              tapHoldTime: ff
            })
          }
        }), (0, vf.jsx)(bE, {
          label: ff("controller:settingsEmoteButton"),
          hint: ff("wheel" === tf.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: tE.B,
          value: tf.emoteButton,
          onChange: ff => {
            (0, zf.m)({
              emoteButton: ff
            })
          }
        }), (0, vf.jsx)(bE, {
          label: ff("controller:settingsAttackMode"),
          hint: ff("toggle" === tf.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: tE.l,
          value: tf.attackMode,
          onChange: ff => {
            (0, zf.m)({
              attackMode: ff
            })
          }
        }), (0, vf.jsx)(Fn.e, {
          label: ff("controller:settingsLargePointer"),
          checked: tf.largePointer,
          onClick: ff => {
            (0, zf.m)({
              largePointer: ff
            })
          },
          circleInfoText: ff("controller:settingsLargePointerInfo")
        })]
      })
    };
    var XE = If(11375);
    const oE = new class {
        constructor(ff) {
          this.router = ff, this.current = null
        }
        claim(ff, tf) {
          const If = this.current;
          If && (this.current = null, If.release(), If.onTakenOver());
          const bf = this.router.register({
              ...ff,
              name: "capture"
            }),
            ef = {
              release: bf,
              onTakenOver: tf
            };
          return this.current = ef, () => {
            this.current === ef && (this.current = null), bf()
          }
        }
      }(Df.c),
      CE = ff => {
        (0, yf.useEffect)((() => {
          if (!ff) return;
          const tf = ff();
          let If = !1;
          const bf = () => {
              If || (If = !0, tf.onEnd())
            },
            ef = oE.claim({
              isActive: () => !If,
              onFrame: ff => {
                tf.onFrame(ff, bf)
              }
            }, bf),
            Lf = void 0 === tf.timeoutMs ? void 0 : window.setTimeout(bf, tf.timeoutMs),
            nf = ff => {
              "Escape" === ff.key && (ff.preventDefault(), ff.stopPropagation(), bf())
            };
          return window.addEventListener("keydown", nf, !0), () => {
            If = !0, ef(), window.clearTimeout(Lf), window.removeEventListener("keydown", nf, !0)
          }
        }), [ff])
      },
      wE = ff => {
        let {
          row: tf,
          capturing: If,
          onCapture: bf,
          holdFillRef: Lf,
          onRebind: nf,
          swapped: Ef
        } = ff;
        const {
          t: af
        } = (0, ef.B)();
        if ("fixed" === tf.kind) return (0, vf.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, vf.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vf.jsx)("div", {
              className: "ControlName",
              children: af(tf.labelKey)
            }), (0, vf.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, vf.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, vf.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, vf.jsx)(Ke, {
                    glyph: "move" === tf.stick ? (0, sf.n)() : (0, sf.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: df
        } = tf, Df = (0, sf.h)(df), zf = (0, sf.j)(df), uf = Df !== zf && (0, sf.c)(df, zf);
        return (0, vf.jsxs)("div", {
          className: hf()("ControlRow PadControlRow", {
            Capturing: If
          }),
          children: [(0, vf.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, vf.jsx)("div", {
              className: "ControlName",
              children: af(tE.i[df])
            }), (0, vf.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!If && (0, vf.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, vf.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    bf(df)
                  },
                  children: (0, vf.jsx)(Ke, {
                    glyph: Df
                  })
                }), uf && (0, vf.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: af("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    nf(df, zf)
                  },
                  children: (0, vf.jsx)(jn.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), If && (0, vf.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, vf.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, vf.jsx)("span", {
                    children: af("controller:settingsCapturePrompt")
                  }), (0, vf.jsx)("div", {
                    ref: Lf,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, vf.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    bf(null)
                  },
                  children: "\xd7"
                })]
              }), If && (0, vf.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, vf.jsx)(Hn.d, {
                  text: af((0, sf.c)(df, (0, sf.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Hn.h
                  }),
                  glyph: (0, sf.h)("menuBack")
                })
              })]
            })]
          }), Ef.map((ff => (0, vf.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, vf.jsx)(Hn.d, {
              text: af("controller:settingsSwapNotice", {
                action: af(tE.i[ff]),
                button: Hn.h
              }),
              glyph: (0, sf.h)(ff)
            })
          }, ff))), If && (0, vf.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${tE.s}ms`
            }
          })]
        })
      },
      UE = [],
      JE = ff => {
        let {
          layoutSetting: tf
        } = ff;
        const {
          t: If
        } = (0, ef.B)(), bf = (0, zf.q)();
        (0, uf.B)();
        const Lf = (0, yf.useRef)(null),
          [nf, Ef] = (0, yf.useState)(null),
          af = (0, yf.useCallback)(((ff, tf) => {
            const If = (0, zf.g)().bindings;
            (0, sf.x)(ff, tf);
            const bf = (0, sf.r)(If, ff);
            Ef(bf.length > 0 ? {
              action: ff,
              swapped: bf
            } : null)
          }), []),
          [df, of] = ((ff, tf) => {
            const [If, bf] = (0, yf.useState)(null), ef = (0, yf.useMemo)((() => If ? () => {
              const ef = (0, sf.h)("menuBack"),
                Lf = new tE.d(ef, (0, sf.h)("menuConfirm"), (ff => (0, sf.c)(If, ff)));
              return {
                onFrame: (bf, nf) => {
                  var Ef;
                  const af = bf.frame.timestampMs,
                    df = Lf.update({
                      ...bf,
                      isDown: ff => (0, Xf.P)(bf.frame.values, ff)
                    }, af);
                  null === (Ef = ff.current) || void 0 === Ef || Ef.style.setProperty("width", 100 * Lf.getBindHoldProgress(af) + "%"), df && ("bind" === df.kind ? (Df.c.consumeButton(df.button), tf(If, df.button)) : Df.c.consumeButton(ef), nf())
                },
                onEnd: () => {
                  bf(null)
                },
                timeoutMs: tE.s
              }
            } : null), [If, ff, tf]);
            return CE(ef), [If, bf]
          })(Lf, af),
          Cf = ff => {
            ff && Ef(null), of(ff)
          };
        (0, yf.useEffect)((() => {
          if (!nf) return;
          const ff = window.setTimeout((() => {
            Ef(null)
          }), tE.fb);
          return () => {
            window.clearTimeout(ff)
          }
        }), [nf]);
        const wf = !bf.swapSticks && 0 === Object.keys(bf.bindings).length;
        return (0, vf.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, vf.jsx)("div", {
            className: "SliderText",
            children: If("controller:settingsRemap")
          }), (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: If("controller:settingsRemapHint")
          }), (0, vf.jsx)(Pn.V, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: wf,
            onClick: () => {
              Cf(null), Ef(null), (0, sf.A)()
            },
            children: If("controller:settingsResetAll")
          }), tf, tE.ab.map(((ff, tf) => (0, vf.jsx)(XE.e, {
            title: If(ff.titleKey),
            defaultOpen: 0 === tf,
            children: ff.rows.map((ff => (0, vf.jsx)(wE, {
              row: ff,
              capturing: "action" === ff.kind && ff.action === df,
              onCapture: Cf,
              holdFillRef: Lf,
              onRebind: af,
              swapped: "action" === ff.kind && (null === nf || void 0 === nf ? void 0 : nf.action) === ff.action ? nf.swapped : UE
            }, "action" === ff.kind ? ff.action : ff.labelKey)))
          }, ff.titleKey)))]
        })
      },
      rE = ff => {
        let {
          deadzone: tf,
          dotRef: If,
          labelKey: bf
        } = ff;
        const {
          t: Lf
        } = (0, ef.B)();
        return (0, vf.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, vf.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, vf.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * tf + "%",
                height: 100 * tf + "%"
              }
            }), (0, vf.jsx)("div", {
              ref: If,
              className: "ControllerTesterDot"
            })]
          }), (0, vf.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Lf(bf)
          })]
        })
      },
      TE = (ff, tf, If, bf) => {
        var ef;
        ff && (ff.style.left = 50 + 50 * Math.max(-1, Math.min(1, tf.x)) + "%", ff.style.top = 50 + 50 * Math.max(-1, Math.min(1, tf.y)) + "%", null === (ef = ff.parentElement) || void 0 === ef || ef.classList.toggle("Active", bf || Math.hypot(tf.x, tf.y) > If))
      },
      OE = ff => {
        const tf = {
            deadzone: ff.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          If = {
            deadzone: ff.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ff.swapSticks ? {
          left: If,
          right: tf
        } : {
          left: tf,
          right: If
        }
      },
      kE = () => {
        const {
          t: ff
        } = (0, ef.B)(), tf = (() => {
          const [ff, tf] = (0, yf.useState)((() => nf.h.getActivePad()));
          return (0, Ue.e)(nf.e, (() => {
            tf(nf.h.getActivePad())
          })), ff
        })(), If = OE((0, zf.q)()), bf = (0, yf.useRef)(null), Lf = (0, yf.useRef)(null), Ef = (0, yf.useRef)([]), af = (0, yf.useRef)(null), df = (0, yf.useRef)(null), [uf, of] = (ff => {
          const [tf, If] = (0, yf.useState)(!1), bf = (0, yf.useMemo)((() => tf ? () => {
            const tf = (0, sf.h)("menuBack"),
              bf = new tE.e;
            return {
              onFrame: (If, ef) => {
                var Lf;
                const nf = bf.update({
                  pressed: If.wasPressed(tf),
                  held: If.isHeld(tf)
                }, If.frame.timestampMs);
                null === (Lf = ff.current) || void 0 === Lf || Lf.style.setProperty("width", 100 * nf + "%"), nf >= 1 && (Df.c.consumeButton(tf), ef())
              },
              onEnd: () => {
                If(!1)
              }
            }
          } : null), [tf, ff]);
          return CE(bf), [tf, If]
        })(Lf);
        (0, yf.useEffect)((() => {
          const ff = ff => {
            for (const If of Xf.db) {
              const tf = (0, Xf.n)(If),
                bf = Ef.current[tf];
              if (!bf) continue;
              const ef = ff.values[tf];
              bf.classList.toggle("Pressed", ef >= Xf.B), (0, Xf.T)(tf) && bf.style.setProperty("--trigger-fill", `${Math.round(100*ef)}%`)
            }
            const tf = OE((0, zf.g)());
            TE(af.current, ff.leftStick, tf.left.deadzone, ff.values[(0, Xf.n)("LS")] >= Xf.B), TE(df.current, ff.rightStick, tf.right.deadzone, ff.values[(0, Xf.n)("RS")] >= Xf.B)
          };
          return tf || ff((0, Xf.x)()), nf.h.onFrame(ff)
        }), [tf]), (0, yf.useEffect)((() => {
          tf || of(!1)
        }), [tf, of]), (0, yf.useEffect)((() => {
          var ff;
          uf && (null === (ff = bf.current) || void 0 === ff || ff.scrollIntoView({
            block: "nearest"
          }))
        }), [uf]);
        const Cf = tE.Y.find((ff => ff.value === (null === tf || void 0 === tf ? void 0 : tf.family)));
        return (0, vf.jsxs)("div", {
          ref: bf,
          className: hf()("SettingBox ControllerTester", {
            Testing: uf
          }),
          children: [(0, vf.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, vf.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [tf && (0, vf.jsx)("div", {
                children: ff("controller:settingsTesterFamily", {
                  family: Cf ? ff(Cf.labelKey) : tf.family
                })
              }), tf && (0, vf.jsx)("div", {
                className: "ControllerTesterPadId",
                children: tf.id
              }), !tf && (0, vf.jsx)("div", {
                children: ff("controller:settingsTesterNoPad")
              })]
            }), (tf || uf) && (0, vf.jsx)(Pn.i, {
              className: "ControllerTesterToggle",
              onClick: () => {
                of(!uf)
              },
              children: ff(uf ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), tf && !uf && (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ff("controller:settingsTesterHint")
          }), uf && (0, vf.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, vf.jsx)(Hn.d, {
              text: ff("controller:settingsTesterTesting", {
                button: Hn.h
              }),
              glyph: (0, sf.h)("menuBack")
            }), (0, vf.jsx)("div", {
              ref: Lf,
              className: "ControllerTesterExitFill"
            })]
          }), (0, vf.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, vf.jsx)(rE, {
              deadzone: If.left.deadzone,
              dotRef: af,
              labelKey: If.left.labelKey
            }), (0, vf.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Xf.db.map((ff => {
                const If = (0, Xf.n)(ff);
                return (0, vf.jsx)("div", {
                  ref: ff => {
                    Ef.current[If] = ff
                  },
                  className: (0, Xf.T)(If) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, vf.jsx)(Ke, {
                    glyph: ff,
                    family: null === tf || void 0 === tf ? void 0 : tf.family
                  })
                }, ff)
              }))
            }), (0, vf.jsx)(rE, {
              deadzone: If.right.deadzone,
              dotRef: df,
              labelKey: If.right.labelKey
            })]
          })]
        })
      },
      KE = (0, yf.memo)((function() {
        const {
          t: ff
        } = (0, ef.B)(), tf = (0, zf.q)(), [If, bf] = (0, yf.useState)(!1);
        return (0, yf.useEffect)((() => {
          if (!If) return;
          const ff = window.setTimeout((() => {
            bf(!1)
          }), tE.fb);
          return () => {
            window.clearTimeout(ff)
          }
        }), [If]), (0, vf.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, vf.jsx)(IE, {
            text: ff("controller:settingsLook")
          }), (0, vf.jsx)(eE, {
            settingKey: "lookSensitivityX",
            label: ff("controller:settingsLookSensitivityX"),
            range: tE.db,
            format: tE.J
          }), (0, vf.jsx)(eE, {
            settingKey: "lookSensitivityY",
            label: ff("controller:settingsLookSensitivityY"),
            range: tE.db,
            format: tE.J
          }), (0, vf.jsx)(eE, {
            settingKey: "aimLookSensitivity",
            label: ff("controller:settingsAimLookSensitivity"),
            range: tE.j,
            format: tE.J
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsLookCurve"),
            hint: ff("controller:settingsLookCurveHint"),
            options: tE.W,
            value: tf.lookCurve,
            onChange: ff => {
              (0, zf.m)({
                lookCurve: ff
              })
            }
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsInvertLookX"),
            checked: tf.invertLookX,
            onClick: ff => {
              (0, zf.m)({
                invertLookX: ff
              })
            }
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsInvertLookY"),
            checked: tf.invertLookY,
            onClick: ff => {
              (0, zf.m)({
                invertLookY: ff
              })
            }
          }), (0, vf.jsx)(eE, {
            settingKey: "lookDeadzone",
            label: ff("controller:settingsLookDeadzone"),
            range: tE.y,
            format: tE.F
          }), (0, vf.jsx)(DE, {}), (0, vf.jsx)(IE, {
            text: ff("controller:settingsMovement")
          }), (0, vf.jsx)(eE, {
            settingKey: "moveDeadzone",
            label: ff("controller:settingsMoveDeadzone"),
            range: tE.y,
            format: tE.F
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsAutoSprint"),
            checked: tf.autoSprint,
            onClick: ff => {
              (0, zf.m)({
                autoSprint: ff
              })
            },
            circleInfoText: ff("controller:settingsAutoSprintInfo")
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsSneak"),
            options: tE.eb,
            value: tf.sneakMode,
            onChange: ff => {
              (0, zf.m)({
                sneakMode: ff
              })
            }
          }), (0, vf.jsx)(IE, {
            text: ff("controller:settingsButtons")
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsPromptFamily"),
            options: tE.Y,
            value: tf.promptFamily,
            onChange: ff => {
              (0, zf.m)({
                promptFamily: ff
              })
            }
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsHideButtonHints"),
            checked: tf.hideButtonHints,
            onClick: ff => {
              (0, zf.m)({
                hideButtonHints: ff
              })
            }
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsVibration"),
            checked: tf.vibration,
            onClick: ff => {
              (0, zf.m)({
                vibration: ff
              }), ff && de("preview")
            }
          }), (0, vf.jsx)(eE, {
            settingKey: "cursorSpeed",
            label: ff("controller:settingsCursorSpeed"),
            range: tE.v,
            format: tE.J
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsCursorMagnetism"),
            checked: tf.cursorMagnetism,
            onClick: ff => {
              (0, zf.m)({
                cursorMagnetism: ff
              })
            }
          }), (0, vf.jsx)(Fn.e, {
            label: ff("controller:settingsMenuBackToCategories"),
            checked: tf.menuBackToCategories,
            onClick: ff => {
              (0, zf.m)({
                menuBackToCategories: ff
              })
            }
          }), (0, vf.jsx)(JE, {
            layoutSetting: (0, vf.jsxs)(vf.Fragment, {
              children: [sf.g.map((If => (0, vf.jsx)(Fn.e, {
                label: ff(tE.S[If]),
                checked: (0, sf.t)(If, tf),
                onClick: ff => {
                  bf(!(0, sf.H)(If, ff))
                }
              }, If))), If && (0, vf.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ff("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, vf.jsx)(uE, {}), (0, vf.jsx)(IE, {
            text: ff("controller:settingsAlternatives")
          }), (0, vf.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ff("controller:settingsAlternativesHint")
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsMenuNavigation"),
            hint: ff("controller:settingsMenuNavigationHint"),
            options: tE.X,
            value: tf.menuNavigation,
            onChange: ff => {
              (0, zf.m)({
                menuNavigation: ff
              })
            }
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsInventoryNavigation"),
            hint: ff("controller:settingsInventoryNavigationHint"),
            options: tE.O,
            value: tf.inventoryNavigation,
            onChange: ff => {
              (0, zf.m)({
                inventoryNavigation: ff
              })
            }
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsQuickChat"),
            hint: ff("controller:settingsQuickChatHint"),
            options: tE.Z,
            value: tf.quickChat,
            onChange: ff => {
              (0, zf.m)({
                quickChat: ff
              })
            }
          }), (0, vf.jsx)(bE, {
            label: ff("controller:settingsLeaderboardButton"),
            hint: ff("controller:settingsLeaderboardButtonHint"),
            options: tE.T,
            value: tf.leaderboardButton,
            onChange: ff => {
              (0, zf.m)({
                leaderboardButton: ff
              })
            }
          }), (0, vf.jsx)(IE, {
            text: ff("controller:settingsTester")
          }), (0, vf.jsx)(kE, {})]
        })
      }));
    (0, ef.b)(bf);
    for (const AE of (0, Lf.l)()) AE.connected ? nf.h.handleConnectionEvent(AE) : nf.h.handleDisconnectionEvent(AE);
    const lE = () => null !== nf.h.getActivePad(),
      BE = () => EI.getState(),
      QE = () => EI.isSteppingSlots(),
      YE = (ff, tf) => {
        const If = Ie.getFocused();
        Ie.isActive() && If && ff.contains(If) && Ie.setFocus(tf, {
          scroll: !1
        })
      }
  },
  10657: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      g: () => df
    });
    var bf = If(1738),
      ef = If(1735);
    const Lf = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      nf = "28de",
      Ef = new Set(["1205"]),
      af = (ff, tf) => {
        const If = (0, bf.b)(ff);
        if ((null === If || void 0 === If ? void 0 : If.vendor) === nf) return Ef.has(If.product) ? "steamdeck" : "xbox";
        if (If && Lf[If.vendor]) return Lf[If.vendor];
        if ((0, ef.c)(ff)) return "nintendo";
        const af = `${ff} ${null!==tf&&void 0!==tf?tf:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(af) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(af) ? "nintendo" : /steam deck/.test(af) ? "steamdeck" : "xbox"
      },
      df = ff => {
        var tf;
        return (null === (tf = (0, bf.b)(ff)) || void 0 === tf ? void 0 : tf.vendor) === nf
      }
  },
  10702: (ff, tf, If) => {
    If.d(tf, {
      c: () => df,
      g: () => Ef
    });
    var bf = If(10652);
    const ef = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Lf = new Set(["capture", "gameplay"]),
      nf = ["Up", "Down", "Left", "Right"],
      Ef = ff => nf.includes(ff),
      af = .25;
    const df = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(bf.cb).fill(!1), this.previousHeld = new Array(bf.cb).fill(!1), this.consumedButtons = new Array(bf.cb).fill(!1), this.suppressedReleases = new Array(bf.cb).fill(!1), this.wakeOwned = new Array(bf.cb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, bf.x)()
      }
      register(ff) {
        return this.consumers.has(ff.name) && console.warn(`Controller consumer "${ff.name}" registered twice; the newer one replaces it.`), this.consumers.set(ff.name, ff), () => {
          var tf;
          this.consumers.get(ff.name) === ff && (this.activeName === ff.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (tf = this.peek) || void 0 === tf ? void 0 : tf.over) === ff.name && (this.peek = null), this.consumers.delete(ff.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ff) {
        return this.held[(0, bf.n)(ff)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(bf.cb).fill(!1), this.previousHeld = new Array(bf.cb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, bf.x)()
      }
      dispatch(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ff, this.previousHeld = this.held, this.held = (0, bf.t)(ff.values, this.previousHeld);
        for (let Lf = 0; Lf < bf.cb; Lf++) this.suppressedReleases[Lf] = !this.held[Lf] && this.consumedButtons[Lf], this.held[Lf] || (this.consumedButtons[Lf] = !1), this.wakeOwned[Lf] && (this.held[Lf] ? (this.consumedButtons[Lf] = !0, this.wakeOwned[Lf] = !1) : ff.values[Lf] < bf.ab && (this.wakeOwned[Lf] = !1));
        Math.hypot(ff.leftStick.x, ff.leftStick.y) < af && (this.leftStickConsumed = !1), Math.hypot(ff.rightStick.x, ff.rightStick.y) < af && (this.rightStickConsumed = !1);
        const ef = this.pickActive();
        if ((null === ef || void 0 === ef ? void 0 : ef.name) !== this.activeName) {
          var nf, Ef, df, sf, Df, zf;
          const ff = this.activeName,
            tf = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            If = null !== (nf = null === ef || void 0 === ef || null === (Ef = ef.peek) || void 0 === Ef ? void 0 : Ef.call(ef)) && void 0 !== nf ? nf : null,
            Lf = null === ff && !!If && !(null === (df = this.consumers.get(If.over)) || void 0 === df || !df.onPeekFrame),
            af = If && (If.over === ff || Lf) ? If : null,
            uf = null !== this.peek && this.peek.over === (null === ef || void 0 === ef ? void 0 : ef.name) ? this.peek : null;
          this.deactivateCurrent(null !== af, null !== uf), this.activeName = null !== (sf = null === ef || void 0 === ef ? void 0 : ef.name) && void 0 !== sf ? sf : null, null === ff || this.handOffPending || this.consumeAllHeld();
          const Xf = null === (Df = null !== af && void 0 !== af ? af : uf) || void 0 === Df ? void 0 : Df.stick;
          "left" === Xf && tf.left ? this.leftStickConsumed = !1 : "right" === Xf && tf.right && (this.rightStickConsumed = !1), this.peek = af, ef || null === ff ? ef && (null === (zf = this.idleResume) || void 0 === zf ? void 0 : zf.name) === ef.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ff,
            left: tf.left && this.leftStickConsumed,
            right: tf.right && this.rightStickConsumed
          }, ef && (this.idleResume = null);
          for (let ef = 0; ef < bf.cb; ef++) this.previousHeld[ef] && !this.held[ef] && (this.suppressedReleases[ef] = !0)
        }
        var uf, Xf;
        (this.handOffPending = !1, ef) && (If && !Lf.has(ef.name) && this.consumeWakePress(ef), ef.onFrame(this.buildInput(ff, tf, If)), this.peek && (null === (uf = this.consumers.get(this.peek.over)) || void 0 === uf || null === (Xf = uf.onPeekFrame) || void 0 === Xf || Xf.call(uf, this.buildInput(ff, tf, !1, this.peek.stick))))
      }
      consumeWakePress(ff) {
        for (let ef = 0; ef < bf.cb; ef++) {
          var tf, If;
          const Lf = bf.db[ef];
          (null !== (tf = null === (If = ff.wakePressActs) || void 0 === If ? void 0 : If.call(ff, Lf)) && void 0 !== tf ? tf : nf.includes(Lf)) || (this.held[ef] ? this.consumedButtons[ef] = !0 : this.lastFrame.values[ef] >= bf.Z && (this.wakeOwned[ef] = !0))
        }
      }
      pickActive() {
        for (const ff of ef) {
          const tf = this.consumers.get(ff);
          if (tf && tf.isActive()) return tf
        }
        return null
      }
      deactivateCurrent() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var If, bf, ef, Lf;
        this.activeName && (null === (If = this.consumers.get(this.activeName)) || void 0 === If || null === (bf = If.onDeactivate) || void 0 === bf || bf.call(If, ff));
        this.peek && !tf && (null === (ef = this.consumers.get(this.peek.over)) || void 0 === ef || null === (Lf = ef.onDeactivate) || void 0 === Lf || Lf.call(ef, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let ef = 0; ef < bf.cb; ef++) this.held[ef] && (this.consumedButtons[ef] = !0);
        const {
          leftStick: tf,
          rightStick: If
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ff && (this.leftStickConsumed || Math.hypot(tf.x, tf.y) >= af), this.rightStickConsumed = "right" !== ff && (this.rightStickConsumed || Math.hypot(If.x, If.y) >= af)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ff) {
        const tf = (0, bf.n)(ff);
        this.held[tf] && (this.consumedButtons[tf] = !0)
      }
      buildInput(ff, tf, If, ef) {
        const Lf = this.held,
          nf = this.previousHeld,
          Ef = ef ? new Array(bf.cb).fill(!0) : [...this.consumedButtons],
          af = ef ? Ef : [...this.suppressedReleases],
          df = !this.leftStickConsumed && (!ef || "left" === ef),
          sf = !this.rightStickConsumed && (!ef || "right" === ef);
        return {
          frame: ff,
          dtMs: tf,
          isHeld: ff => {
            const tf = (0, bf.n)(ff);
            return Lf[tf] && !Ef[tf]
          },
          wasPressed: ff => {
            const tf = (0, bf.n)(ff);
            return Lf[tf] && !nf[tf] && !Ef[tf]
          },
          wasReleased: ff => {
            const tf = (0, bf.n)(ff);
            return !Lf[tf] && nf[tf] && !af[tf]
          },
          value: tf => {
            const If = (0, bf.n)(tf);
            return Ef[If] ? 0 : ff.values[If]
          },
          leftStick: df ? ff.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: sf ? ff.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: If
        }
      }
    }
  },
  10678: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf.i,
      d: () => zf.l,
      g: () => Qf,
      k: () => Yf,
      m: () => Af,
      q: () => Sf
    });
    var bf = If(77),
      ef = If(1044),
      Lf = If(28),
      nf = If(1761),
      Ef = If(36),
      af = If(10683),
      df = If(10652),
      sf = If(10676),
      Df = If(10646),
      zf = If(2408),
      uf = If(10689);
    const Xf = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      of = "controllerSettings",
      Cf = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      wf = ["auto", ...af.b],
      Uf = ff => tf => "number" === typeof tf && Number.isFinite(tf) ? (0, uf.t)(tf, ff) : void 0,
      Jf = ff => "boolean" === typeof ff ? ff : void 0,
      rf = ff => tf => (0, ef.g)(ff, tf) ? tf : void 0,
      Tf = {
        lookSensitivityX: Uf(uf.db),
        lookSensitivityY: Uf(uf.db),
        aimLookSensitivity: Uf(uf.j),
        invertLookX: Jf,
        invertLookY: Jf,
        lookCurve: rf(df.X),
        lookDeadzone: Uf(uf.y),
        moveDeadzone: Uf(uf.y),
        swapSticks: Jf,
        autoSprint: Jf,
        sneakMode: rf(["toggle", "hold"]),
        tapHoldTime: rf(["short", "medium", "long"]),
        attackMode: rf(["hold", "toggle"]),
        promptFamily: rf(wf),
        hideButtonHints: Jf,
        vibration: Jf,
        cursorSpeed: Uf(uf.v),
        cursorMagnetism: Jf,
        buttonRepeat: rf(df.q),
        largePointer: Jf,
        menuBackToCategories: Jf,
        swapConfirmBack: Jf,
        menuNavigation: rf(["hybrid", "focus", "cursor"]),
        inventoryNavigation: rf(["hybrid", "slot", "cursor"]),
        quickChat: rf(["wheel", "off"]),
        leaderboardButton: rf(["shop", "leaderboard"]),
        gyroAiming: Jf,
        gyroSensitivity: Uf(uf.M),
        gyroActivation: rf(["always", "aiming", "button"]),
        gyroButton: rf(df.db),
        emoteButton: rf(["tapHold", "wheel"])
      },
      Of = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      kf = ff => {
        const tf = {};
        if ("object" !== typeof ff || null === ff) return tf;
        for (const [If, bf] of Object.entries(ff)) Object.prototype.hasOwnProperty.call(sf.i, If) && (0, ef.g)(df.db, bf) && (tf[If] = bf);
        return tf
      },
      Kf = ff => {
        const tf = {};
        for (const If of Object.keys(Xf))("bindings" === If ? Object.keys(ff.bindings).length > 0 : ff[If] !== Xf[If]) && (tf[If] = ff[If]);
        0 !== Object.keys(tf).length ? Ef.l.setItem(of, tf) : Ef.l.removeItem(of)
      };
    let lf = (() => {
        const ff = Ef.l.getItem(of),
          tf = (ff => {
            const tf = "object" === typeof ff && null !== ff ? ff : {},
              If = {
                ...Xf,
                bindings: kf(tf.bindings)
              };
            for (const ef of Object.keys(Tf)) {
              const ff = Tf[ef](tf[ef]);
              void 0 !== ff && (If[ef] = ff)
            }
            const bf = Object.keys(tf).filter((ff => !!Object.prototype.hasOwnProperty.call(Xf, ff) && ("bindings" === ff ? "object" !== typeof tf.bindings || null === tf.bindings || Object.keys(tf.bindings).length !== Object.keys(If.bindings).length : If[ff] !== tf[ff])));
            return bf.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${bf.join(", ")}`), If
          })(ff);
        return null !== ff && void 0 !== ff && Kf(tf), tf
      })(),
      Bf = {
        ...lf,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ff = {},
            tf = new URLSearchParams(window.location.search);
          for (const {
              param: If,
              key: bf
            }
            of Of) {
            const ef = Tf[bf](tf.get(If));
            void 0 !== ef && (ff[bf] = ef)
          }
          return ff
        })()
      };
    const Qf = () => Bf,
      Yf = () => {
        var ff, tf;
        const If = Qf().promptFamily;
        return "auto" !== If ? If : null !== (ff = null === (tf = Df.h.getActivePad()) || void 0 === tf ? void 0 : tf.family) && void 0 !== ff ? ff : "xbox"
      },
      Af = ff => {
        const tf = Bf;
        lf = {
          ...lf,
          ...ff
        }, Kf(lf), Bf = {
          ...Bf,
          ...ff
        }, (ff => {
          Lf.f.Os(zf.l, Bf), Cf.some((tf => ff[tf] !== Bf[tf])) && Lf.f.Os(zf.i, Bf)
        })(tf)
      },
      Sf = () => {
        const [ff, tf] = (0, bf.useState)(Bf);
        return (0, nf.e)(zf.l, tf), ff
      }
  },
  11146: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    const bf = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      ef = ff => bf.has(ff)
  },
  10646: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf.e,
      h: () => Cf
    });
    var bf = If(10652),
      ef = If(10657);
    const Lf = .1,
      nf = .3;
    class Ef {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ff, tf) {
        const If = null === this.lastMs ? 0 : Math.min(Math.max(0, tf - this.lastMs), 100);
        this.lastMs = tf;
        const bf = Math.hypot(ff.x, ff.y);
        if (bf >= nf) return this.anchor = null, void(this.returning = !0);
        bf >= Lf || (this.returning = !1);
        const ef = this.anchor;
        if (!ef || Math.hypot(ff.x - ef.x, ff.y - ef.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ff.x,
          y: ff.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += If, this.steadyMs < 1e3) return;
        const Ef = Math.max(bf, Math.hypot(ef.x, ef.y));
        Ef < Lf ? this.deadzone = 0 : this.returning && (this.deadzone = Ef + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ff) {
        return Math.hypot(ff.x, ff.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ff
      }
    }
    var af = If(10661),
      df = If(1729),
      sf = If(1735),
      Df = If(10665),
      zf = If(2408);
    const uf = nf,
      Xf = ff => {
        const tf = new Array(bf.cb).fill(0);
        for (let If = 0; If < bf.cb && If < ff.buttons.length; If++) {
          const ef = ff.buttons[If];
          tf[If] = ef.pressed && !(0, bf.T)(If) ? Math.max(ef.value, bf.B) : ef.value
        }
        return tf
      },
      of = (ff, tf) => {
        var If, bf;
        return {
          x: null !== (If = ff.axes[tf]) && void 0 !== If ? If : 0,
          y: null !== (bf = ff.axes[tf + 1]) && void 0 !== bf ? bf : 0
        }
      };
    const Cf = new class {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : af.c;
        this.readGamepads = ff, this.requireTrustedPads = tf, this.nativeReader = If, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ff => {
          ff.isTrusted && this.trustedIndices.add(ff.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ff => {
          this.trustedIndices.delete(ff.gamepad.index)
        }, this.tD = ff => {
          if (this.rafId = 0, !this.running) return;
          const tf = 0 === this.lastTimestampMs ? 16 : Math.min(100, ff - this.lastTimestampMs);
          this.lastTimestampMs = ff;
          try {
            this.poll(ff, tf)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.tD))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(ff) {
        return this.frameListeners.add(ff), () => {
          this.frameListeners.delete(ff)
        }
      }
      onActivePadChanged(ff) {
        return this.connectionListeners.add(ff), () => {
          this.connectionListeners.delete(ff)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ff) {
        return this.connectedListeners.add(ff), () => {
          this.connectedListeners.delete(ff)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ff = this.readPads()[this.activeInfo.index],
          tf = ff ? this.readPad(ff) : null;
        return tf && tf.id === this.activeInfo.id ? ff : null
      }
      poll(ff, tf) {
        var If, ef;
        const Lf = this.readPads();
        let nf = null,
          af = !1;
        const df = [],
          sf = Math.max(Lf.length, this.slots.length);
        for (let Jf = 0; Jf < sf; Jf++) {
          var Df;
          const tf = Jf < Lf.length ? Lf[Jf] : null,
            If = tf ? this.readPad(tf) : null;
          if (!If || !If.connected || !this.isUsable(If)) {
            this.slots[Jf] = null;
            continue
          }
          let ef = this.slots[Jf];
          ef && ef.id === If.id || (ef = {
            id: If.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Ef,
            rightRest: new Ef
          }, this.slots[Jf] = ef);
          const sf = of(If, 0),
            zf = of(If, 2);
          !ef.leftSettled && Math.hypot(sf.x, sf.y) < uf && (ef.leftSettled = !0), !ef.rightSettled && Math.hypot(zf.x, zf.y) < uf && (ef.rightSettled = !0), ef.leftRest.observe(sf, ff), ef.rightRest.observe(zf, ff);
          const Cf = Xf(If),
            wf = (0, bf.t)(Cf, ef.held),
            Uf = ef.held,
            rf = wf.map(((ff, tf) => ff && !Uf[tf]));
          ef.held = wf;
          const Tf = {
            pad: If,
            slot: ef,
            values: Cf
          };
          Jf === (null === (Df = this.activeInfo) || void 0 === Df ? void 0 : Df.index) && If.id === this.activeInfo.id ? (nf = Tf, af = rf.includes(!0)) : rf.includes(!0) && df.push({
            polled: Tf,
            rose: rf
          })
        }
        const zf = this.slots.some((ff => null !== ff));
        if (zf !== this.anyPadConnected) {
          this.anyPadConnected = zf;
          for (const ff of this.connectedListeners) ff()
        }
        const Cf = null !== (If = null === (ef = nf) || void 0 === ef ? void 0 : ef.slot.held) && void 0 !== If ? If : [],
          wf = af ? void 0 : df.find((ff => {
            let {
              rose: tf
            } = ff;
            return tf.some(((ff, tf) => ff && !Cf[tf]))
          }));
        if (wf ? (nf = wf.polled, this.setActive(wf.polled.pad)) : this.activeInfo && !nf && this.setActive(null), !nf || !this.activeInfo) return;
        const Uf = ((ff, tf) => {
          let {
            pad: If,
            slot: ef,
            values: Lf
          } = ff;
          const nf = (0, bf.x)(tf);
          return nf.values = Lf, ef.leftSettled && (nf.leftStick = ef.leftRest.apply(of(If, 0))), ef.rightSettled && (nf.rightStick = ef.rightRest.apply(of(If, 2))), nf
        })(nf, ff);
        for (const bf of this.frameListeners) bf(Uf, tf, this.activeInfo)
      }
      readPad(ff) {
        const tf = this.readSnapshot(ff);
        return tf && (0, sf.f)(tf) ? (0, Df.c)(tf) : tf
      }
      readSnapshot(ff) {
        if (this.nativeReader) try {
          return this.nativeReader(ff)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, af.f)(ff)
      }
      isUsable(ff) {
        return !(0, df.g)(ff.id) && ("standard" !== ff.mapping ? (this.warnedNonStandardIds.has(ff.id) || (this.warnedNonStandardIds.add(ff.id), console.warn(`Controller "${ff.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ff.index))
      }
      setActive(ff) {
        this.activeInfo = ff ? {
          index: ff.index,
          id: ff.id,
          family: (0, ef.e)(ff.id, ff.vendorName)
        } : null;
        for (const tf of this.connectionListeners) tf(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ff) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ff)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.tD))
      }
    }(af.e, !0);
    Cf.listenForConnections()
  },
  11158: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf
    });
    const bf = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  11251: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      h: () => Ef
    });
    var bf = If(28),
      ef = If(11238);
    let Lf = !1;
    const nf = () => Lf,
      Ef = ff => {
        ff !== Lf && (Lf = ff, bf.f.Os(ef.h, Lf))
      }
  },
  11247: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      c: () => af
    });
    var bf = If(28),
      ef = If(11238);
    let Lf = null,
      nf = 0;
    const Ef = () => Lf,
      af = ff => {
        null === ff && null === Lf || (Lf = null === ff ? null : {
          id: ++nf,
          holdMs: ff
        }, bf.f.Os(ef.l, Lf))
      }
  },
  11259: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      c: () => Ef
    });
    var bf = If(28),
      ef = If(11238);
    let Lf = !1;
    const nf = () => Lf,
      Ef = ff => {
        ff !== Lf && (Lf = ff, bf.f.Os(ef.p, Lf))
      }
  },
  11346: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      h: () => Ef
    });
    var bf = If(28),
      ef = If(11238);
    let Lf = !1;
    const nf = () => Lf,
      Ef = ff => {
        ff !== Lf && (Lf = ff, bf.f.Os(ef.t, Lf))
      }
  },
  11197: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf
    });
    class bf {
      constructor() {
        this.downAtMs = null
      }
      update(ff, tf, If, bf) {
        if (ff) return this.downAtMs = If, null;
        if (null === this.downAtMs) return null;
        const ef = If - this.downAtMs >= bf;
        return tf ? ef ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, ef ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10721: (ff, tf, If) => {
    If.d(tf, {
      c: () => Df,
      e: () => zf,
      h: () => Ef,
      i: () => Jf,
      j: () => Uf
    });
    var bf = If(36),
      ef = If(10683),
      Lf = If(10652);
    const nf = (() => {
        try {
          return If(10729)
        } catch {
          return null
        }
      })(),
      Ef = [...Lf.db, "LeftStick", "RightStick"],
      af = new Map,
      df = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      sf = (new Set(Object.values(df)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      Df = (ff, tf) => {
        var If, bf;
        return null !== (If = null === (bf = sf[df[ff]]) || void 0 === bf ? void 0 : bf[tf]) && void 0 !== If ? If : 1
      },
      zf = (ff, tf) => {
        const If = `./${df[ff]}/${tf}.svg`;
        let bf = af.get(If);
        return void 0 === bf && (bf = nf ? nf(If) : "", af.set(If, bf)), bf
      },
      uf = new Set,
      Xf = [],
      of = ff => {
        if (!uf.has(ff)) {
          uf.add(ff);
          for (const tf of Ef) {
            const If = zf(ff, tf);
            if (If) {
              const ff = new Image;
              ff.crossOrigin = "anonymous", ff.src = If, Xf.push(ff)
            }
          }
        }
      },
      Cf = "controllerGlyphFamily";
    let wf = null;
    const Uf = ff => {
        ff !== wf && (wf = ff, bf.l.setItem(Cf, ff), of(ff))
      },
      Jf = () => {
        const ff = bf.l.getItem(Cf);
        (0, ef.c)(ff) && ff !== wf && (wf = ff, of(ff))
      }
  },
  11364: (ff, tf, If) => {
    If.d(tf, {
      b: () => hf,
      e: () => vf
    });
    var bf = If(77),
      ef = If(28),
      Lf = If(1761),
      nf = If(10670),
      Ef = If(10646),
      af = If(10702),
      df = If(10678);
    const sf = {
        x: 0,
        y: 0,
        z: 0
      },
      Df = Math.PI / 180,
      zf = ff => Math.hypot(ff.x, ff.y, ff.z),
      uf = (ff, tf) => ({
        x: ff.x * tf,
        y: ff.y * tf,
        z: ff.z * tf
      }),
      Xf = (ff, tf) => ({
        x: ff.x + tf.x,
        y: ff.y + tf.y,
        z: ff.z + tf.z
      }),
      of = (ff, tf) => ({
        x: ff.x - tf.x,
        y: ff.y - tf.y,
        z: ff.z - tf.z
      }),
      Cf = ff => {
        const tf = zf(ff);
        return 0 === tf ? sf : uf(ff, 1 / tf)
      },
      wf = ff => ({
        min: {
          ...ff
        },
        max: {
          ...ff
        }
      }),
      Uf = (ff, tf) => ({
        min: {
          x: Math.min(ff.min.x, tf.x),
          y: Math.min(ff.min.y, tf.y),
          z: Math.min(ff.min.z, tf.z)
        },
        max: {
          x: Math.max(ff.max.x, tf.x),
          y: Math.max(ff.max.y, tf.y),
          z: Math.max(ff.max.z, tf.z)
        }
      }),
      Jf = (ff, tf) => ff.max.x - ff.min.x <= tf && ff.max.y - ff.min.y <= tf && ff.max.z - ff.min.z <= tf;
    class rf {
      constructor() {
        this.bias = sf, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = sf, this.windowSec = 0
      }
      update(ff) {
        const tf = this.gyroRange ? Uf(this.gyroRange, ff.gyro) : wf(ff.gyro),
          If = ff.accel ? this.accelRange ? Uf(this.accelRange, ff.accel) : wf(ff.accel) : null;
        if (!Jf(tf, 1) || If && !Jf(If, .01)) return void this.restartWindow(ff);
        if (this.gyroRange = tf, this.accelRange = If, this.sum = Xf(this.sum, uf(ff.gyro, ff.dtSec)), this.windowSec += ff.dtSec, this.windowSec < 1) return;
        const bf = uf(this.sum, 1 / this.windowSec);
        if (zf(bf) > 5) return;
        const ef = of(bf, this.bias);
        let Lf = 0;
        !this.calibrated || this.windowSec >= 3 ? Lf = 1 : zf(ef) <= 1 && (Lf = Math.min(1, ff.dtSec / 1)), this.bias = Xf(this.bias, uf(ef, Lf)), this.calibrated = this.calibrated || Lf > 0
      }
      correct(ff) {
        return of(ff, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = sf, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = sf, this.windowSec = 0
      }
      restartWindow(ff) {
        this.gyroRange = wf(ff.gyro), this.accelRange = ff.accel ? wf(ff.accel) : null, this.sum = sf, this.windowSec = 0
      }
    }
    class Tf {
      constructor() {
        this.down = null
      }
      update(ff, tf, If) {
        const bf = Cf(uf(tf, -1));
        if (!this.down) return this.down = bf, bf;
        const ef = uf(ff, Df * If),
          Lf = this.down,
          nf = {
            x: Lf.x - (ef.y * Lf.z - ef.z * Lf.y),
            y: Lf.y - (ef.z * Lf.x - ef.x * Lf.z),
            z: Lf.z - (ef.x * Lf.y - ef.y * Lf.x)
          },
          Ef = 0 === zf(bf) ? 0 : Math.min(1, If / .25);
        var af, df;
        return this.down = Cf((df = Ef, Xf(af = nf, uf(of(bf, af), df)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Of {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ff, tf, If) {
        const bf = Math.hypot(ff, tf),
          ef = Math.max(0, Math.min(1, (bf - 2) / 2)),
          Lf = {
            yaw: ff * (1 - ef),
            pitch: tf * (1 - ef),
            dtSec: If
          };
        for (this.entries.push(Lf), this.windowSec += If; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let nf = 0,
          Ef = 0;
        for (const df of this.entries) nf += df.yaw * df.dtSec, Ef += df.pitch * df.dtSec;
        const af = this.windowSec > 0 ? {
          yaw: nf / this.windowSec,
          pitch: Ef / this.windowSec
        } : {
          yaw: Lf.yaw,
          pitch: Lf.pitch
        };
        return {
          yaw: ff * ef + af.yaw,
          pitch: tf * ef + af.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class kf {
      constructor() {
        this.calibrator = new rf, this.gravity = new Tf, this.smoother = new Of
      }
      process(ff, tf, If) {
        const bf = Math.max(0, Math.min(.05, tf));
        this.calibrator.update({
          ...ff,
          dtSec: bf
        });
        const ef = this.calibrator.correct(ff.gyro);
        let Lf = ef.y;
        "player" === If && ff.accel && (Lf = ((ff, tf) => {
          const If = ff.y * tf.y + ff.z * tf.z;
          return -Math.sign(If) * Math.min(1.41 * Math.abs(If), Math.hypot(ff.y, ff.z))
        })(ef, this.gravity.update(ef, ff.accel, bf)));
        const nf = this.smoother.apply(Lf, ef.x, bf),
          Ef = ((ff, tf) => {
            const If = Math.hypot(ff, tf);
            if (If >= 1) return {
              yaw: ff,
              pitch: tf
            };
            const bf = If / 1;
            return {
              yaw: ff * bf,
              pitch: tf * bf
            }
          })(nf.yaw, nf.pitch);
        return {
          yawDeg: Ef.yaw * bf,
          pitchDeg: Ef.pitch * bf
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const Kf = (ff, tf) => {
      var If, bf, ef;
      const Lf = tf * Df,
        nf = null !== (If = ff.beta) && void 0 !== If ? If : 0,
        Ef = null !== (bf = ff.gamma) && void 0 !== bf ? bf : 0;
      return {
        x: nf * Math.cos(Lf) - Ef * Math.sin(Lf),
        y: nf * Math.sin(Lf) + Ef * Math.cos(Lf),
        z: null !== (ef = ff.alpha) && void 0 !== ef ? ef : 0
      }
    };
    var lf = If(11373);
    class Bf {
      constructor(ff, tf, If) {
        this.hid = ff, this.sink = tf, this.onControllersChanged = If, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ff => {
          this.openController(ff.device).catch((ff => {
            console.warn("Could not open motion controller", ff)
          }))
        }, this.onDisconnect = ff => {
          this.opening.has(ff.device) && this.disconnectedWhileOpening.add(ff.device);
          const tf = this.controllers.get(ff.device);
          tf && (this.forget(tf), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ff = await this.hid.getDevices();
        for (const tf of ff) await this.openController(tf).catch((ff => {
          console.warn("Could not open motion controller", ff)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ff of [...this.controllers.values()]) this.forget(ff);
        this.onControllersChanged()
      }
      async request() {
        const ff = await this.hid.requestDevice({
          filters: lf.o
        });
        let tf = 0;
        for (const If of ff) await this.openController(If).catch((ff => {
          console.warn("Could not open motion controller", ff), tf++
        }));
        return tf
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ff => null !== (0, lf.g)(ff.vendorId, ff.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ff => ff.kind))
      }
      forget(ff) {
        ff.device.removeEventListener("inputreport", ff.onReport), this.controllers.get(ff.device) === ff && this.controllers.delete(ff.device)
      }
      async openController(ff) {
        const tf = (0, lf.g)(ff.vendorId, ff.productId);
        if (!tf || !this.running || this.controllers.has(ff) || this.opening.has(ff)) return;
        this.opening.add(ff);
        let If = !1;
        try {
          ff.opened || await ff.open()
        } finally {
          this.opening.delete(ff), If = this.disconnectedWhileOpening.delete(ff)
        }
        if (If) return void ff.close().catch((ff => {
          console.debug("Could not close an unplugged motion controller", ff)
        }));
        if (!this.running) return;
        const bf = {
          device: ff,
          kind: tf,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ff => {
            this.onReport(bf, ff)
          }
        };
        this.controllers.set(ff, bf), ff.addEventListener("inputreport", bf.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(bf)
        } catch (ef) {
          console.warn(`Could not turn on motion for ${tf}`, ef), this.controllers.get(ff) === bf && (this.forget(bf), this.onControllersChanged())
        }
      }
      async enableMotion(ff) {
        let {
          device: tf,
          kind: If
        } = ff;
        if ((0, lf.k)(If))
          for (const bf of lf.D[If]) await tf.receiveFeatureReport(bf).catch((ff => {
            console.debug(`Motion controller feature report ${bf} unavailable`, ff)
          }));
        else
          for (let bf = 0; bf < 2; bf++)
            for (const {
                subcommand: ff,
                args: If
              }
              of lf.G) await tf.sendReport(lf.K, (0, lf.d)(this.switchPacketCounter++, ff, If)), await new Promise((ff => {
              setTimeout(ff, 60)
            }))
      }
      onReport(ff, tf) {
        const If = (0, lf.z)(ff.kind, tf.reportId, tf.data, ff.device.productId);
        if (!If) return;
        const bf = null === ff.lastEventMs ? 0 : (tf.timeStamp - ff.lastEventMs) / 1e3;
        ff.lastEventMs = tf.timeStamp;
        let ef = If.dtSec;
        if (null !== ef && bf > 0 && (ef = Math.max(.001, Math.min(.017, bf / If.readings.length))), null === ef && null !== If.sensorClock && (0, lf.k)(ff.kind)) {
          const tf = (0, lf.C)(ff.kind, ff.lastClock, If.sensorClock);
          ff.lastClock = If.sensorClock, ef = 0 === tf ? null : tf
        }
        if (ff.lastReadingMs = tf.timeStamp, this.isPreferred(ff, tf.timeStamp))
          for (const nf of If.readings) {
            var Lf;
            this.sink(nf, null !== (Lf = ef) && void 0 !== Lf ? Lf : bf, `hid${ff.openedOrder}`)
          }
      }
      isPreferred(ff, tf) {
        const If = ff => 1e6 * lf.v[ff.kind] + ff.openedOrder;
        for (const bf of this.controllers.values())
          if (bf !== ff && tf - bf.lastReadingMs < 500 && If(bf) < If(ff)) return !1;
        return !0
      }
    }
    var Qf = If(99);
    const Yf = () => DeviceMotionEvent,
      Af = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Qf.isMobile)(),
      Sf = () => {
        var ff;
        const tf = null === (ff = window.screen.orientation) || void 0 === ff ? void 0 : ff.angle;
        return "number" === typeof tf ? tf : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Vf {
      constructor(ff, tf) {
        this.sink = ff, this.onStateChanged = tf, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ff => {
            console.warn("Could not enable the motion sensor", ff)
          }))
        }, this.onMotion = ff => {
          const tf = ff.rotationRate;
          if (!tf || null === tf.alpha && null === tf.beta && null === tf.gamma) return;
          const If = null === this.lastEventMs ? 0 : (ff.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ff.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Kf(tf, Sf()),
            accel: null
          }, If, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Yf().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ff = Yf().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ff) return void this.listen();
        let tf;
        this.disarmGestureRequest();
        try {
          tf = await ff.call(DeviceMotionEvent)
        } catch (If) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), If
        }
        this.wanted && ("granted" === tf ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(ff) {
        this.state !== ff && (this.state = ff, this.onStateChanged())
      }
    }
    const jf = "controllerGyroStatusChanged",
      Rf = {
        jV: 0,
        RV: 0
      },
      Pf = ff => {
        var tf, If;
        return "undefined" === typeof document || (null === (tf = null === (If = document.featurePolicy) || void 0 === If ? void 0 : If.allowsFeature(ff)) || void 0 === tf || tf)
      };
    class yf {
      constructor() {
        this.processor = new kf, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ff => {
          const tf = ff.gyroAiming && Ef.h.hasConnectedPad();
          var If, bf;
          tf !== this.phoneRunning && (this.phoneRunning = tf, tf ? null === (If = this.phone) || void 0 === If || If.start() : null === (bf = this.phone) || void 0 === bf || bf.stop());
          if (ff.gyroAiming !== this.running) {
            var ef, Lf;
            if (this.running = ff.gyroAiming, this.running) null === (ef = this.hid) || void 0 === ef || ef.start().catch((ff => {
              console.warn("Could not open motion controllers", ff)
            }));
            else null === (Lf = this.hid) || void 0 === Lf || Lf.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          ef.f.Os(jf, this.getStatus())
        };
        const ff = (() => {
            var ff;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ff = navigator.hid) && void 0 !== ff ? ff : null
          })(),
          tf = Pf("hid");
        this.hidBlocked = null !== ff && !tf, this.hid = ff && tf ? new Bf(ff, ((ff, tf, If) => {
          this.lastHidReadingMs = performance.now(), this.feed(ff, tf, "player", If)
        }), this.publishStatus) : null;
        const If = Pf("accelerometer") && Pf("gyroscope");
        this.phoneBlocked = Af() && !If, this.phone = Af() && If ? new Vf(((ff, tf, If) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ff, tf, "local", If)
        }), this.publishStatus) : null, ef.f.subscribe(df.d, this.syncWithSettings), Ef.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, df.g)()), this.publishStatus()
        })), this.syncWithSettings((0, df.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ff, tf, If, bf;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ff = null === (tf = this.hid) || void 0 === tf ? void 0 : tf.getConnectedKinds()) && void 0 !== ff ? ff : [],
          phoneMotion: null !== (If = null === (bf = this.phone) || void 0 === bf ? void 0 : bf.getState()) && void 0 !== If ? If : "off",
          padConnected: Ef.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ff;
        await (null === (ff = this.phone) || void 0 === ff ? void 0 : ff.requestPermission())
      }
      drainLookDelta() {
        const ff = performance.now();
        ff - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ff;
        const tf = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const If = (0, df.g)();
        return If.gyroAiming && (ff => {
          let {
            activation: tf,
            isHeld: If,
            useButton: bf,
            gyroButton: ef
          } = ff;
          return "always" === tf || If("aiming" === tf ? bf : ef)
        })({
          activation: If.gyroActivation,
          isHeld: ff => af.c.isButtonHeld(ff),
          useButton: (0, nf.h)("use"),
          gyroButton: If.gyroButton
        }) ? ((ff, tf) => ({
          jV: -ff.yawDeg * tf * Df,
          RV: -ff.pitchDeg * tf * Df
        }))(tf, If.gyroSensitivity) : Rf
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ff, tf) {
        this.feed(ff, tf, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ff, tf, If, bf) {
        this.source !== bf && (this.processor.reset(), this.source = bf);
        const ef = this.processor.process(ff, tf, If);
        this.pendingYawDeg += ef.yawDeg, this.pendingPitchDeg += ef.pitchDeg
      }
    }
    let mf = null;
    const hf = () => (mf || (mf = new yf), mf),
      vf = () => {
        const [ff, tf] = (0, bf.useState)((() => hf().getStatus()));
        return (0, Lf.e)(jf, tf), (0, bf.useEffect)((() => {
          tf(hf().getStatus())
        }), []), ff
      }
  },
  11373: (ff, tf, If) => {
    If.d(tf, {
      C: () => Cf,
      D: () => kf,
      G: () => Of,
      K: () => Jf,
      d: () => Tf,
      g: () => af,
      k: () => bf,
      o: () => Ef,
      s: () => df,
      v: () => sf,
      z: () => Uf
    });
    const bf = ff => "dualShock4" === ff || "dualSense" === ff,
      ef = 1356,
      Lf = 1406,
      nf = [{
        vendorId: ef,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: ef,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: ef,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: ef,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: ef,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Lf,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Lf,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Lf,
        productId: 8199,
        kind: "joyConRight"
      }],
      Ef = nf.map((ff => {
        let {
          vendorId: tf,
          productId: If
        } = ff;
        return {
          vendorId: tf,
          productId: If
        }
      })),
      af = (ff, tf) => {
        var If, bf;
        return null !== (If = null === (bf = nf.find((If => If.vendorId === ff && If.productId === tf))) || void 0 === bf ? void 0 : bf.kind) && void 0 !== If ? If : null
      },
      df = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      sf = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Df = 2e3 / 32767,
      zf = 1 / 8192,
      uf = 936 / 13371,
      Xf = (ff, tf, If) => ({
        x: ff.getInt16(tf, !0) * If,
        y: ff.getInt16(tf + 2, !0) * If,
        z: ff.getInt16(tf + 4, !0) * If
      }),
      of = ff => 0 === ff.x && 0 === ff.y && 0 === ff.z,
      Cf = (ff, tf, If) => null === tf ? null : "dualShock4" === ff ? 16 * (If - tf & 65535) / 3 / 1e6 : (If - tf >>> 0) / 3 / 1e6,
      wf = (ff, tf) => "joyConRight" === tf ? {
        x: ff.y,
        y: -ff.z,
        z: -ff.x
      } : {
        x: -ff.y,
        y: ff.z,
        z: -ff.x
      },
      Uf = (ff, tf, If, ef) => bf(ff) ? ((ff, tf, If, bf) => {
        const ef = ((ff, tf, If) => "dualShock4" === ff ? 1 === tf && If >= 63 ? 0 : 17 === tf && If >= 65 ? 2 : null : 1 === tf && If >= 62 ? 0 : 49 === tf && If >= 63 ? 1 : null)(ff, tf, If.byteLength);
        if (null === ef) return null;
        if (2976 === bf && 1 === tf && 0 !== (4 & If.getUint8(30))) return null;
        const Lf = ef + ("dualShock4" === ff ? 12 : 15),
          nf = Xf(If, Lf, Df),
          Ef = Xf(If, Lf + 6, zf);
        return of(nf) && of(Ef) ? null : {
          readings: [{
            gyro: nf,
            accel: Ef
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ff ? If.getUint16(ef + 9, !0) : If.getUint32(ef + 27, !0)
        }
      })(ff, tf, If, ef) : ((ff, tf, If) => {
        if (48 !== tf && 49 !== tf || If.byteLength < 48) return null;
        const bf = [];
        for (let ef = 0; ef < 3; ef++) {
          const tf = Xf(If, 12 + 12 * ef, 244e-6),
            Lf = Xf(If, 18 + 12 * ef, uf);
          if (of(Lf) && of(tf)) return null;
          bf.push({
            gyro: wf(Lf, ff),
            accel: wf(tf, ff)
          })
        }
        return {
          readings: bf,
          dtSec: .005,
          sensorClock: null
        }
      })(ff, tf, If),
      Jf = 1,
      rf = [0, 1, 64, 64, 0, 1, 64, 64],
      Tf = (ff, tf, If) => new Uint8Array([15 & ff, ...rf, tf, ...If]),
      Of = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      kf = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10709: (ff, tf, If) => {
    If.d(tf, {
      e: () => yf,
      f: () => xf,
      g: () => Of,
      j: () => uf.i,
      k: () => vf,
      n: () => hf,
      r: () => kf,
      s: () => Nf,
      u: () => uf.q,
      y: () => uf.u,
      B: () => Mf,
      F: () => uf.C,
      H: () => Vf
    });
    var bf = If(77),
      ef = If(22),
      Lf = If(28),
      nf = If(1761),
      Ef = If(1480),
      af = If(10678),
      df = If(10714),
      sf = If(10657),
      Df = If(10646),
      zf = If(10721),
      uf = If(1708),
      Xf = If(10652),
      of = If(11146),
      Cf = If(6126),
      wf = If(766);
    class Uf {
      constructor(ff) {
        this.deps = ff, this.pads = new Map
      }
      observe(ff, tf, If) {
        if (!this.deps.touchOnly) return;
        const bf = this.pads.get(tf.id);
        "proven" !== bf && If ? (this.pads.set(tf.id, "proven"), void 0 !== bf && this.deps.onReleased(tf, ff, ff.timestampMs - bf)) : void 0 === bf && (this.pads.set(tf.id, ff.timestampMs), this.deps.onHeld(tf, ff)), this.deps.setMayHide("proven" === this.pads.get(tf.id))
      }
    }
    const Jf = ff => ff.values.flatMap(((ff, tf) => ff >= Xf.Z ? [String(tf)] : [])).join(",") || "none",
      rf = (ff, tf, bf, ef, Lf) => {
        const nf = (0, uf.f)(),
          Ef = document.visibilityState,
          af = document.hasFocus(),
          df = "held" === ff ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => If(5273))), Promise.resolve().then((() => If(1494))), Promise.resolve().then((() => If(799)))]).then((If => {
          let [{
            logControllerHudHoldToGtag: sf
          }, {
            logClientLineFromEveryPage: Df
          }, {
            siteUsed: zf
          }] = If;
          sf(ff, tf.family, null === Lf ? void 0 : Math.round(Lf / 1e3)), Df(df, Tf(tf, bf, ef, Lf, nf, Ef, af, zf))
        }), (() => {}))
      },
      Tf = (ff, tf, If, bf, ef, Lf, nf, Ef) => {
        var af;
        const df = {
          pad_id: ff.id.slice(0, 120),
          pad_family: ff.family,
          pad_mapping: null !== (af = null === If || void 0 === If ? void 0 : If.mapping) && void 0 !== af ? af : "unread",
          pad_axes: If ? String(If.axes.length) : "unread",
          pad_buttons: If ? String(If.buttons.length) : "unread",
          pressed: Jf(tf),
          ms_since_touch: null === ef ? "none" : String(Math.round(tf.timestampMs - ef)),
          visibility: Lf,
          focused: String(nf),
          site: Ef
        };
        return null !== bf && (df.held_ms = String(Math.round(bf))), df
      };
    const Of = ff => !ff.repeat && !(0, of.c)(ff.key),
      kf = "PadHidesCursor";
    let Kf = !1;
    const lf = ff => {
        ff !== Kf && (Kf = ff, document.documentElement.classList.toggle(kf, ff))
      },
      Bf = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ff) {
          let tf = !1,
            If = !1;
          ff.values.forEach(((ff, bf) => {
            const ef = ff >= (this.buttonsDown[bf] ? Xf.ab : Xf.Z);
            ef && !this.buttonsDown[bf] && (tf = !0, If = !0), this.buttonsDown[bf] = ef
          }));
          return [ff.leftStick, ff.rightStick].forEach(((ff, bf) => {
            const ef = this.stickAnchors[bf];
            Math.hypot(ff.x, ff.y) < (ef ? Xf.ab : .3) ? this.stickAnchors[bf] = null : (!ef || Math.hypot(ff.x - ef.x, ff.y - ef.y) >= .3) && (this.stickAnchors[bf] = {
              x: ff.x,
              y: ff.y
            }, tf = !0, If ||= !ef)
          })), tf && (this.lastActivityMs = ff.timestampMs), this.onlyMovedOn = tf && !If, tf
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ff) {
          return !(ff - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ff => ff)) || this.stickAnchors.some((ff => null !== ff)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ff => null !== ff))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Qf = (Yf = () => Df.h.getActiveGamepad(), new Uf({
        touchOnly: "touchOnly" === (0, wf.e)(),
        setMayHide: uf.r,
        onHeld: (ff, tf) => {
          rf("held", ff, tf, Yf(), null)
        },
        onReleased: (ff, tf, If) => {
          rf("released", ff, tf, Yf(), If)
        }
      }));
    var Yf;
    let Af = null,
      Sf = !1;
    const Vf = () => Sf;
    let jf = null,
      Rf = !1,
      Pf = null;
    const yf = () => Pf;
    let mf = !1;
    const hf = (ff, tf) => {
        if (!Bf.observe(ff)) return !1;
        if (Qf.observe(ff, tf, Bf.isStickOffRest()), mf && Bf.wasOnlyMoveOn() && !(0, uf.i)()) return !1;
        mf = !1, Sf = !1;
        const If = !(0, uf.i)();
        return If && (Af = ff, Pf = !Kf && Rf && jf ? {
          ...jf
        } : null), Rf = !1, (0, uf.q)("gamepad"), lf(!0), (0, zf.j)((0, af.k)()), If
      },
      vf = ff => !(0, uf.i)() || ff === Af,
      Nf = () => {
        Bf.reset()
      },
      Gf = () => {
        const ff = ef.c.get("activeInputDevice"),
          tf = "gamepad" === ff ? Df.h.getActivePad() : null;
        return {
          device: ff,
          inGame: (0, Ef.s)(),
          padMovesMouse: null !== tf && (0, sf.g)(tf.id)
        }
      },
      Zf = ff => {
        document.pointerLockElement ? jf = null : (jf ??= {
          x: 0,
          y: 0
        }, jf.x = ff.clientX, jf.y = ff.clientY)
      },
      xf = () => {
        const ff = new Cf.d,
          tf = tf => {
            ff.reset(), mf = !1, (0, uf.q)(tf)
          },
          If = ff => {
            if (ff.isTrusted) {
              if (ff instanceof KeyboardEvent) {
                if ((0, uf.m)(ff), !Of(ff)) return;
                Sf = !0
              }
              if (ff instanceof PointerEvent && "touch" === ff.pointerType) return jf = null, void tf("touch");
              ff instanceof PointerEvent && (Zf(ff), Rf = !0), ("pointerdown" !== ff.type || (ff => {
                let {
                  device: tf,
                  inGame: If,
                  padMovesMouse: bf
                } = ff;
                return !("gamepad" === tf && bf && If)
              })(Gf())) && tf("keyboardMouse")
            }
          },
          bf = ff => {
            ff.isTrusted && (jf = null, tf("touch"))
          },
          nf = ff => {
            ff.isTrusted && "touch" !== ff.pointerType && !ff.relatedTarget && (jf = null)
          },
          Ef = If => {
            if (!If.isTrusted || "touch" === If.pointerType) return;
            Zf(If);
            const bf = If.movementX || 0,
              Lf = If.movementY || 0;
            if (0 === bf && 0 === Lf) return;
            if (Rf = !0, lf(!1), "keyboardMouse" === ef.c.get("activeInputDevice")) return;
            const nf = Bf.isHolding(If.timeStamp),
              Ef = Gf(),
              af = (ff => {
                let {
                  device: tf,
                  inGame: If,
                  padMovesMouse: bf,
                  padHolding: ef
                } = ff;
                return ("gamepad" !== tf || !bf) && "keyboardMouse" !== tf && (If || !ef)
              })({
                ...Ef,
                inGame: Ef.inGame && (0, df.i)(),
                padHolding: nf
              });
            af && ff.add(bf, Lf, If.timeStamp) && (tf("keyboardMouse"), mf = Bf.isStickOffRest())
          },
          af = ff => {
            lf("gamepad" === ff)
          },
          sf = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", If, sf), window.addEventListener("pointerdown", If, sf), window.addEventListener("wheel", If, sf), window.addEventListener("touchstart", bf, sf), window.addEventListener("pointermove", Ef, sf), window.addEventListener("pointerout", nf, sf);
        const Df = Lf.f.subscribe("appManagerUpdated|activeInputDevice", af);
        return af(ef.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", If, sf), window.removeEventListener("pointerdown", If, sf), window.removeEventListener("wheel", If, sf), window.removeEventListener("touchstart", bf, sf), window.removeEventListener("pointermove", Ef, sf), window.removeEventListener("pointerout", nf, sf), jf = null, Lf.f.unsubscribe(Df), lf(!1)
        }
      },
      Mf = () => {
        const [ff, tf] = (0, bf.useState)(af.k);
        return (0, nf.e)(af.b, (() => {
          tf((0, af.k)())
        })), (0, nf.e)(Df.e, (() => {
          tf((0, af.k)())
        })), ff
      }
  },
  10683: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf,
      c: () => ef
    });
    const bf = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      ef = ff => bf.includes(ff)
  },
  10714: (ff, tf, If) => {
    If.d(tf, {
      e: () => df,
      i: () => sf,
      j: () => af,
      m: () => Ef
    });
    var bf = If(22),
      ef = If(1975),
      Lf = If(2149);
    const nf = new Map,
      Ef = (ff, tf) => (nf.has(ff) && console.warn(`Gameplay blocker "${ff}" registered twice; the newer one replaces it.`), nf.set(ff, tf), () => {
        nf.get(ff) === tf && nf.delete(ff)
      }),
      af = () => (0, Lf.e)(document.activeElement),
      df = function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [tf, If] of nf)
          if (!ff.includes(tf) && If()) return tf;
        return null
      },
      sf = function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === bf.c.get("gameState") && (!(0, ef.l)() && (!af() && null === df(ff)))
      }
  },
  10652: (ff, tf, If) => {
    If.d(tf, {
      B: () => Df,
      F: () => Jf,
      H: () => Af,
      L: () => rf,
      P: () => wf,
      T: () => Cf,
      X: () => df,
      Z: () => zf,
      ab: () => uf,
      b: () => Vf,
      c: () => Yf,
      cb: () => ef,
      db: () => bf,
      fb: () => Of,
      g: () => sf,
      gb: () => Qf,
      j: () => af,
      kb: () => Sf,
      n: () => Ef,
      ob: () => Tf,
      q: () => Kf,
      t: () => Uf,
      w: () => kf,
      x: () => Lf
    });
    const bf = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      ef = bf.length,
      Lf = function() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(ef).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ff
        }
      },
      nf = Object.fromEntries(bf.map(((ff, tf) => [ff, tf]))),
      Ef = ff => nf[ff],
      af = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const bf = Math.hypot(ff.x, ff.y);
        if (bf <= tf) return {
          x: 0,
          y: 0
        };
        const ef = Math.min(1, (bf - tf) / Math.max(1e-4, If - tf));
        return {
          x: ff.x / bf * ef,
          y: ff.y / bf * ef
        }
      },
      df = ["exponential", "linear", "boost"],
      sf = (ff, tf) => {
        const If = Math.hypot(ff.x, ff.y);
        if (0 === If) return {
          x: 0,
          y: 0
        };
        const bf = ((ff, tf) => {
          const If = Math.max(0, Math.min(1, ff));
          return "linear" === tf ? If : If * If
        })(If, tf);
        return {
          x: ff.x / If * bf,
          y: ff.y / If * bf
        }
      },
      Df = .5,
      zf = .3,
      uf = .2,
      Xf = Ef("LT"),
      of = Ef("RT"),
      Cf = ff => ff === Xf || ff === of,
      wf = (ff, tf) => {
        const If = Ef(tf);
        return Cf(If) ? ff[If] > .35 : ff[If] >= Df
      },
      Uf = (ff, tf) => ff.map(((ff, If) => Cf(If) ? tf[If] ? ff > .35 : ff >= .55 : ff >= Df)),
      Jf = ["Up", "Down", "Left", "Right"],
      rf = ff => Jf.includes(ff),
      Tf = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ff.x, ff.y) < tf ? null : Math.abs(ff.x) > Math.abs(ff.y) ? ff.x > 0 ? "Right" : "Left" : ff.y > 0 ? "Down" : "Up"
      },
      Of = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      kf = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Kf = ["default", "slow", "off"],
      lf = 800,
      Bf = 250,
      Qf = (ff, tf) => "off" === tf ? null : "slow" === tf ? {
        initialDelayMs: Math.max(ff.initialDelayMs, lf),
        intervalMs: Math.max(ff.intervalMs, Bf)
      } : ff;
    class Yf {
      constructor(ff) {
        this.readTiming = ff, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ff, tf) {
        return ff ? this.held ? !!(this.timing && tf >= this.nextFireMs) && (this.nextFireMs = tf + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = tf + (null !== (If = null === (bf = this.timing) || void 0 === bf ? void 0 : bf.initialDelayMs) && void 0 !== If ? If : 0), !0) : (this.held = !1, !1);
        var If, bf
      }
      reset() {
        this.held = !1
      }
    }
    const Af = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Sf = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Vf {
      constructor(ff) {
        this.timer = ff, this.direction = null
      }
      update(ff, tf) {
        return ff !== this.direction && (this.timer.reset(), this.direction = ff), this.timer.update(null !== ff, tf) ? ff : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11190: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    let bf = -1 / 0;
    const ef = () => {
        bf = performance.now()
      },
      Lf = ff => performance.now() - bf < ff
  },
  11154: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      d: () => Lf
    });
    var bf = If(10678),
      ef = If(10652);
    const Lf = ff => (0, ef.gb)(ff, (0, bf.g)().buttonRepeat),
      nf = ff => new ef.c((() => Lf(ff)))
  },
  10697: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => Lf,
      h: () => Ef
    });
    var bf = If(28),
      ef = If(10678);
    const Lf = (ff, tf) => "OpenShop" === ff ? "shop" === tf : "OpenLobbyLeaderboard" !== ff || "leaderboard" === tf;
    let nf = !1;
    const Ef = ff => {
        ff !== nf && (nf = ff, bf.f.Os(ef.b, (0, ef.g)()))
      },
      af = () => ((ff, tf) => "shop" === ff && tf ? "shop" : "leaderboard")((0, ef.g)().leaderboardButton, nf)
  },
  10689: (ff, tf, If) => {
    If.d(tf, {
      B: () => Tf,
      F: () => zf,
      H: () => uf,
      J: () => Df,
      L: () => rf,
      M: () => df,
      O: () => wf,
      S: () => Bf,
      T: () => Jf,
      W: () => of,
      X: () => Cf,
      Y: () => Xf,
      Z: () => Uf,
      ab: () => Sf,
      d: () => Rf,
      db: () => Lf,
      e: () => yf,
      eb: () => Of,
      fb: () => Pf,
      i: () => Qf,
      j: () => nf,
      jb: () => Kf,
      l: () => lf,
      p: () => kf,
      r: () => Vf,
      s: () => jf,
      t: () => sf,
      v: () => af,
      y: () => Ef
    });
    var bf = If(10676),
      ef = If(10652);
    const Lf = {
        min: 25,
        max: 500,
        step: 5
      },
      nf = {
        min: 25,
        max: 100,
        step: 5
      },
      Ef = {
        min: 0,
        max: .4,
        step: .01
      },
      af = {
        min: 25,
        max: 300,
        step: 5
      },
      df = {
        min: .5,
        max: 6,
        step: .1
      },
      sf = (ff, tf) => {
        if (!Number.isFinite(ff)) return tf.min;
        const If = tf.min + Math.round((ff - tf.min) / tf.step) * tf.step,
          bf = Math.min(tf.max, Math.max(tf.min, If));
        return Math.round(1e3 * bf) / 1e3
      },
      Df = ff => `${Math.round(ff)}%`,
      zf = ff => Df(100 * ff),
      uf = ff => `${ff.toFixed(1)}\xd7`,
      Xf = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      of = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Cf = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      wf = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Uf = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Jf = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      rf = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Tf = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Of = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      kf = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Kf = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      lf = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Bf = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Qf = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      Yf = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Af = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Sf = bf.h.map((ff => {
        let {
          group: tf,
          actions: If
        } = ff;
        const bf = If.map((ff => ({
          kind: "action",
          action: ff
        })));
        return {
          titleKey: Yf[tf],
          rows: "gameplay" === tf ? [...Af, ...bf] : bf
        }
      })),
      Vf = ef.db.filter((ff => "Home" !== ff)),
      jf = 1e4;
    class Rf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ff, this.openButton = tf, this.accepts = If, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ff, tf) {
        var If;
        this.updateIgnored(ff, tf);
        const bf = tf - (null !== (If = this.startMs) && void 0 !== If ? If : tf) >= 250;
        for (const ef of Vf)
          if (ef !== this.cancelButton && bf && !this.ignoredUntilMs.has(ef) && ff.wasPressed(ef) && this.accepts(ef)) return {
            kind: "bind",
            button: ef
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ff.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = tf
        }
        return null === this.cancelDownAtMs ? null : ff.isHeld(this.cancelButton) && tf - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ff.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ff) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ff - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ff, tf) {
        if (null === this.startMs) {
          this.startMs = tf;
          for (const tf of Vf) ff.isDown(tf) && this.ignoredUntilMs.set(tf, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, tf + 250)
        }
        for (const [If, bf] of this.ignoredUntilMs) {
          const ef = ff.isDown(If);
          bf === 1 / 0 ? ef || If !== this.openButton ? ef || this.ignoredUntilMs.delete(If) : this.ignoredUntilMs.set(If, tf + 250) : tf >= bf ? this.ignoredUntilMs.delete(If) : ef && this.ignoredUntilMs.set(If, 1 / 0)
        }
      }
    }
    const Pf = 6e3;
    class yf {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ff, tf) {
        let {
          pressed: If,
          held: bf
        } = ff;
        if (If) {
          const ff = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ff && tf - ff < 1500 ? [...this.pressesAtMs, tf] : [tf], this.pressesAtMs.length >= 3) return 1
        }
        return bf ? (this.downAtMs ??= tf, Math.min(1, (tf - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11335: (ff, tf, If) => {
    function bf(ff, tf) {
      return 0 === ff.length ? 0 : ff[Math.min(ff.length - 1, Math.floor(tf * ff.length))]
    }

    function ef(ff) {
      return ff.toFixed(1)
    }
    If.d(tf, {
      b: () => ef,
      c: () => bf
    })
  },
  11223: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => ef
    });
    var bf = If(28);
    const ef = "localBlockBroken";

    function Lf() {
      return {
        onPlayerChangeBlock(ff, tf, If, Lf, nf, Ef) {
          "Air" === Ef && bf.f.Os(ef)
        }
      }
    }
  },
  11214: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(1436);

    function ef(ff, tf) {
      var If, ef;
      try {
        const If = (0, bf.b)();
        if ("function" === typeof If) {
          const bf = new If(ff, tf);
          if (bf.type === ff) return bf
        }
      } catch {}
      const Lf = document.createEvent("Event");
      return Lf.initEvent(ff, null !== (If = null === tf || void 0 === tf ? void 0 : tf.bubbles) && void 0 !== If && If, null !== (ef = null === tf || void 0 === tf ? void 0 : tf.cancelable) && void 0 !== ef && ef), Lf
    }
  },
  10729: (ff, tf, If) => {
    var bf = {
      "./nintendo/A.svg": 10735,
      "./nintendo/B.svg": 10739,
      "./nintendo/Down.svg": 10745,
      "./nintendo/Home.svg": 10748,
      "./nintendo/LB.svg": 10752,
      "./nintendo/LS.svg": 10757,
      "./nintendo/LT.svg": 10764,
      "./nintendo/Left.svg": 10770,
      "./nintendo/LeftStick.svg": 10779,
      "./nintendo/Menu.svg": 10786,
      "./nintendo/RB.svg": 10791,
      "./nintendo/RS.svg": 10800,
      "./nintendo/RT.svg": 10802,
      "./nintendo/Right.svg": 10810,
      "./nintendo/RightStick.svg": 10819,
      "./nintendo/Up.svg": 10828,
      "./nintendo/View.svg": 10834,
      "./nintendo/X.svg": 10836,
      "./nintendo/Y.svg": 10841,
      "./playstation/A.svg": 10846,
      "./playstation/B.svg": 10855,
      "./playstation/Down.svg": 10858,
      "./playstation/Home.svg": 10864,
      "./playstation/LB.svg": 10868,
      "./playstation/LS.svg": 10873,
      "./playstation/LT.svg": 10876,
      "./playstation/Left.svg": 10879,
      "./playstation/LeftStick.svg": 10886,
      "./playstation/Menu.svg": 10895,
      "./playstation/RB.svg": 10904,
      "./playstation/RS.svg": 10913,
      "./playstation/RT.svg": 10922,
      "./playstation/Right.svg": 10929,
      "./playstation/RightStick.svg": 10934,
      "./playstation/Up.svg": 10938,
      "./playstation/View.svg": 10945,
      "./playstation/X.svg": 10950,
      "./playstation/Y.svg": 10955,
      "./steamdeck/A.svg": 10962,
      "./steamdeck/B.svg": 10964,
      "./steamdeck/Down.svg": 10969,
      "./steamdeck/Home.svg": 10975,
      "./steamdeck/LB.svg": 10977,
      "./steamdeck/LS.svg": 10980,
      "./steamdeck/LT.svg": 10988,
      "./steamdeck/Left.svg": 10996,
      "./steamdeck/LeftStick.svg": 11005,
      "./steamdeck/Menu.svg": 11007,
      "./steamdeck/RB.svg": 11013,
      "./steamdeck/RS.svg": 11018,
      "./steamdeck/RT.svg": 11021,
      "./steamdeck/Right.svg": 11024,
      "./steamdeck/RightStick.svg": 11026,
      "./steamdeck/Up.svg": 11029,
      "./steamdeck/View.svg": 11033,
      "./steamdeck/X.svg": 11036,
      "./steamdeck/Y.svg": 11043,
      "./xbox/A.svg": 11046,
      "./xbox/B.svg": 11054,
      "./xbox/Down.svg": 11062,
      "./xbox/Home.svg": 11065,
      "./xbox/LB.svg": 11074,
      "./xbox/LS.svg": 11081,
      "./xbox/LT.svg": 11087,
      "./xbox/Left.svg": 11090,
      "./xbox/LeftStick.svg": 11093,
      "./xbox/Menu.svg": 11101,
      "./xbox/RB.svg": 11104,
      "./xbox/RS.svg": 11111,
      "./xbox/RT.svg": 11115,
      "./xbox/Right.svg": 11120,
      "./xbox/RightStick.svg": 11126,
      "./xbox/Up.svg": 11134,
      "./xbox/View.svg": 11139,
      "./xbox/X.svg": 11141,
      "./xbox/Y.svg": 11144
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 10729
  },
  10735: (ff, tf, If) => {
    ff.exports = If.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10739: (ff, tf, If) => {
    ff.exports = If.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10745: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10748: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10752: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10757: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10764: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10770: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10779: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10786: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10791: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10800: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10802: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10810: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10819: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10828: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10834: (ff, tf, If) => {
    ff.exports = If.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10836: (ff, tf, If) => {
    ff.exports = If.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10841: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10846: (ff, tf, If) => {
    ff.exports = If.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10855: (ff, tf, If) => {
    ff.exports = If.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10858: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10864: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10868: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10873: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10876: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10879: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10886: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10895: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10904: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10913: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10922: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10929: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10934: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10938: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10945: (ff, tf, If) => {
    ff.exports = If.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10950: (ff, tf, If) => {
    ff.exports = If.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10955: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10962: (ff, tf, If) => {
    ff.exports = If.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10964: (ff, tf, If) => {
    ff.exports = If.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10969: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10975: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10977: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10980: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10988: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10996: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11005: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11007: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11013: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11018: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11021: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11024: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11026: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11029: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11033: (ff, tf, If) => {
    ff.exports = If.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11036: (ff, tf, If) => {
    ff.exports = If.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11043: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11046: (ff, tf, If) => {
    ff.exports = If.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11054: (ff, tf, If) => {
    ff.exports = If.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11062: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11065: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11074: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11081: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11087: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11090: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11093: (ff, tf, If) => {
    ff.exports = If.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11101: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11104: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11111: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11115: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11120: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11126: (ff, tf, If) => {
    ff.exports = If.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11134: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11139: (ff, tf, If) => {
    ff.exports = If.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11141: (ff, tf, If) => {
    ff.exports = If.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11144: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);