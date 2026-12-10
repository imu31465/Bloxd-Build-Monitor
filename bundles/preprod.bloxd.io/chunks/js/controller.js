export const id = 38;
export const ids = [38];
export const modules = {
  10707: (rr, Wr, or) => {
    var mr = {
      "./nintendo/A.svg": 10712,
      "./nintendo/B.svg": 10717,
      "./nintendo/Down.svg": 10724,
      "./nintendo/Home.svg": 10731,
      "./nintendo/LB.svg": 10734,
      "./nintendo/LS.svg": 10737,
      "./nintendo/LT.svg": 10742,
      "./nintendo/Left.svg": 10748,
      "./nintendo/LeftStick.svg": 10756,
      "./nintendo/Menu.svg": 10764,
      "./nintendo/RB.svg": 10769,
      "./nintendo/RS.svg": 10774,
      "./nintendo/RT.svg": 10777,
      "./nintendo/Right.svg": 10784,
      "./nintendo/RightStick.svg": 10788,
      "./nintendo/Up.svg": 10794,
      "./nintendo/View.svg": 10803,
      "./nintendo/X.svg": 10809,
      "./nintendo/Y.svg": 10817,
      "./playstation/A.svg": 10820,
      "./playstation/B.svg": 10822,
      "./playstation/Down.svg": 10830,
      "./playstation/Home.svg": 10837,
      "./playstation/LB.svg": 10846,
      "./playstation/LS.svg": 10849,
      "./playstation/LT.svg": 10852,
      "./playstation/Left.svg": 10860,
      "./playstation/LeftStick.svg": 10865,
      "./playstation/Menu.svg": 10873,
      "./playstation/RB.svg": 10877,
      "./playstation/RS.svg": 10880,
      "./playstation/RT.svg": 10888,
      "./playstation/Right.svg": 10897,
      "./playstation/RightStick.svg": 10906,
      "./playstation/Up.svg": 10915,
      "./playstation/View.svg": 10921,
      "./playstation/X.svg": 10923,
      "./playstation/Y.svg": 10929,
      "./steamdeck/A.svg": 10938,
      "./steamdeck/B.svg": 10947,
      "./steamdeck/Down.svg": 10949,
      "./steamdeck/Home.svg": 10958,
      "./steamdeck/LB.svg": 10961,
      "./steamdeck/LS.svg": 10970,
      "./steamdeck/LT.svg": 10979,
      "./steamdeck/Left.svg": 10986,
      "./steamdeck/LeftStick.svg": 10995,
      "./steamdeck/Menu.svg": 10999,
      "./steamdeck/RB.svg": 11003,
      "./steamdeck/RS.svg": 11012,
      "./steamdeck/RT.svg": 11016,
      "./steamdeck/Right.svg": 11024,
      "./steamdeck/RightStick.svg": 11031,
      "./steamdeck/Up.svg": 11034,
      "./steamdeck/View.svg": 11041,
      "./steamdeck/X.svg": 11050,
      "./steamdeck/Y.svg": 11059,
      "./xbox/A.svg": 11067,
      "./xbox/B.svg": 11073,
      "./xbox/Down.svg": 11082,
      "./xbox/Home.svg": 11084,
      "./xbox/LB.svg": 11091,
      "./xbox/LS.svg": 11099,
      "./xbox/LT.svg": 11103,
      "./xbox/Left.svg": 11105,
      "./xbox/LeftStick.svg": 11109,
      "./xbox/Menu.svg": 11116,
      "./xbox/RB.svg": 11125,
      "./xbox/RS.svg": 11130,
      "./xbox/RT.svg": 11138,
      "./xbox/Right.svg": 11142,
      "./xbox/RightStick.svg": 11145,
      "./xbox/Up.svg": 11149,
      "./xbox/View.svg": 11151,
      "./xbox/X.svg": 11153,
      "./xbox/Y.svg": 11159
    };

    function xr(rr) {
      var Wr = Vr(rr);
      return or(Wr)
    }

    function Vr(rr) {
      if (!or.o(mr, rr)) {
        var Wr = new Error("Cannot find module '" + rr + "'");
        throw Wr.code = "MODULE_NOT_FOUND", Wr
      }
      return mr[rr]
    }
    xr.keys = function() {
      return Object.keys(mr)
    }, xr.resolve = Vr, rr.exports = xr, xr.id = 10707
  },
  11242: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      e: () => Vr,
      h: () => Zr,
      k: () => Rr
    });
    var mr = or(2347);

    function xr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = mr.c.get("_spectatorHud")) || void 0 === Wr ? void 0 : Wr.watchingId) && void 0 !== rr ? rr : null
    }

    function Vr() {
      return null !== xr()
    }

    function Zr(rr) {
      return function() {
        Vr() || rr(...arguments)
      }
    }

    function dr(rr, Wr) {
      if (null === rr || void 0 === rr) return !1;
      const or = xr();
      return null === or ? Wr(rr) : `${rr}` === `${or}`
    }

    function Rr(rr) {
      let Wr = xr();
      return mr.c.subscribe("_spectatorHud", (() => {
        const or = xr();
        or !== Wr && (Wr = or, rr(or))
      }))
    }
  },
  10662: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      c: () => xr,
      g: () => Vr,
      k: () => Sr,
      l: () => nr,
      m: () => gr,
      o: () => dr,
      s: () => mr,
      u: () => Er,
      w: () => Br
    });
    const mr = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      xr = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: mr
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Vr = {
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
      Zr = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      dr = rr => {
        var Wr;
        return null !== (Wr = Zr.find((Wr => Wr.includes(rr)))) && void 0 !== Wr ? Wr : [rr]
      },
      Rr = Object.fromEntries(xr.flatMap((rr => {
        let {
          group: Wr,
          actions: or
        } = rr;
        return or.map((rr => [rr, Wr]))
      }))),
      gr = rr => Rr[rr],
      Xr = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      nr = rr => {
        var Wr;
        return [gr(rr), ...null !== (Wr = Xr[rr]) && void 0 !== Wr ? Wr : []]
      },
      Sr = new Set(["menu", "inventory", "keyboard"]),
      Er = {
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
      Br = new Set(["forward", "backward", "left", "right"])
  },
  10658: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Fr,
      C: () => pr,
      G: () => Cr,
      J: () => Xr,
      N: () => ar,
      R: () => wr,
      c: () => Dr,
      e: () => Lr,
      h: () => Sr,
      k: () => Er,
      m: () => kr,
      o: () => fr,
      s: () => Ar,
      v: () => Kr,
      w: () => Or
    });
    var mr = or(10662),
      xr = or(10671),
      Vr = or(10631),
      Zr = or(10684);
    const dr = rr => {
        var Wr, or;
        return null !== (Wr = null === (or = mr.b.find((Wr => {
          let [or] = Wr;
          return or === rr
        }))) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : rr
      },
      Rr = (rr, Wr) => {
        var or;
        const xr = dr(Wr);
        return null !== (or = rr[xr]) && void 0 !== or ? or : mr.g[xr]
      },
      gr = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((rr => {
        let [Wr, or] = rr;
        return [
          [Wr, or],
          [or, Wr]
        ]
      }))),
      Xr = (rr, Wr) => null !== rr && void 0 !== rr ? rr : "nintendo" === Wr,
      nr = rr => Xr((0, xr.h)().swapConfirmBack, (0, xr.l)()) && gr.get(rr) || rr,
      Sr = rr => Rr((0, xr.h)().bindings, nr(rr)),
      Er = rr => mr.g[dr(nr(rr))],
      Br = Object.keys(mr.g),
      Nr = rr => "gameplay" === (0, mr.m)(rr) ? ["gameplay"] : (0, mr.l)(rr),
      Ur = (rr, Wr) => {
        const or = Nr(Wr);
        return Nr(rr).some((rr => or.includes(rr)))
      },
      zr = (rr, Wr, or) => {
        const xr = Rr(rr, Wr),
          Zr = new Set((0, mr.o)(Wr)),
          gr = [...Zr];
        for (let mr = gr.pop(); mr; mr = gr.pop())
          for (const Wr of Br) {
            const Vr = Rr(rr, Wr);
            Zr.has(Wr) || Vr !== or && Vr !== xr || !Ur(mr, Wr) || (Zr.add(Wr), gr.push(Wr))
          }
        const Xr = {
          ...rr
        };
        for (const nr of Zr) {
          const Wr = Rr(rr, nr) === xr ? or : xr,
            Zr = (0, mr.l)(nr).some((rr => mr.k.has(rr)));
          if ((0, Vr.F)(Wr) && Zr) return null;
          Xr[dr(nr)] = Wr
        }
        for (const Vr of Object.keys(Xr)) Xr[Vr] === mr.g[Vr] && delete Xr[Vr];
        return Xr
      },
      Dr = (rr, Wr) => null !== zr((0, xr.h)().bindings, nr(rr), Wr),
      pr = (rr, Wr) => {
        if (Sr(rr) === Wr) return !0;
        const or = zr((0, xr.h)().bindings, nr(rr), Wr);
        return !!or && ((0, xr.m)({
          bindings: or
        }), !0)
      },
      Kr = (rr, Wr) => {
        const or = (0, mr.o)(Wr);
        return Br.filter((Wr => dr(Wr) === Wr && !or.includes(Wr) && Rr(rr, nr(Wr)) !== Sr(Wr)))
      },
      Lr = ["southpaw", "triggersSwapped"],
      lr = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Qr = rr => Object.keys(lr[rr]),
      Fr = (rr, Wr) => "southpaw" === rr ? Wr.swapSticks : Qr(rr).every((or => Rr(Wr.bindings, or) === lr[rr][or])),
      ar = (rr, Wr) => {
        const or = (0, xr.h)();
        let Vr = or.bindings;
        for (const xr of Qr(rr)) {
          const or = Wr ? lr[rr][xr] : mr.g[xr];
          if (Vr = zr(Vr, xr, or), !Vr) return !1
        }
        return (0, xr.m)({
          swapSticks: "southpaw" === rr ? Wr : or.swapSticks,
          bindings: Vr
        }), !0
      },
      Cr = () => {
        (0, xr.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Ar = () => (0, xr.h)().swapSticks ? "RightStick" : "LeftStick",
      fr = () => (0, xr.h)().swapSticks ? "LeftStick" : "RightStick",
      wr = rr => (0, xr.h)().swapSticks && (0, Vr.F)(rr),
      Or = rr => wr(rr) ? Ar() : fr(),
      kr = rr => {
        if (mr.w.has(rr)) return Ar();
        const Wr = mr.u[rr];
        return Wr && ("leaderboard" !== Wr || (0, Zr.f)(rr, (0, Zr.d)())) ? Sr(Wr) : null
      }
  },
  10623: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      ControllerCategory: () => ld,
      ControllerGlyph: () => ax,
      ControllerRoot: () => LZ,
      PadLobbyShortcuts: () => IZ,
      PadSneakChip: () => fZ,
      PadTooltip: () => OZ,
      attachPressToContinue: () => YZ,
      getBoundButton: () => Xr.h,
      getControllerSettings: () => Sr.h,
      getGlyphForNoaAction: () => Xr.m,
      getInventoryCursorState: () => Fd,
      getMenuShortcutButton: () => To,
      getPadGlyphIconName: () => aZ,
      getPadGlyphIconUrl: () => CZ,
      getPadRepeatTiming: () => Nr.g,
      handOverPadFocus: () => Ad,
      hasActivePad: () => Qd,
      isPadSteppingSlots: () => Cd
    });
    const mr = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var xr = or(1329),
      Vr = or(1686),
      Zr = or(10627),
      dr = or(79),
      Rr = or(20),
      gr = or(25),
      Xr = or(10658),
      nr = or(10688),
      Sr = or(10671),
      Er = or(10695),
      Br = or(10631),
      Nr = or(11173),
      Ur = or(11178),
      zr = or(2e3);
    const Dr = (rr, Wr, or) => Math.max(Wr, Math.min(or, rr)),
      pr = rr => Math.min(rr.width, rr.height) / 720,
      Kr = rr => Math.max(.15, rr);
    class Lr {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(rr, Wr) {
        const or = Math.hypot(rr.x, rr.y) >= (rr => Math.max(.3, rr))(Wr);
        return this.locked ? (this.locked = or, !1) : or
      }
    }
    const lr = (rr, Wr) => {
        const or = Dr(Wr.dtMs, 0, 100),
          mr = or / 1e3,
          xr = pr(Wr.viewport) * (Wr.cursorSpeedPercent / 100),
          Vr = (0, Br.l)(Wr.stick, Kr(Wr.moveDeadzone)),
          Zr = Math.hypot(Vr.x, Vr.y),
          dr = ((rr, Wr, or) => {
            if (Wr < .3) return 0;
            const mr = or / 350;
            return Wr >= .85 ? Math.min(1, rr + mr) : Math.max(0, rr - mr)
          })(rr.speedRamp, Zr, or);
        let Rr = rr.x,
          gr = rr.y;
        if (Zr > 0) {
          const rr = .45 + .55 * dr,
            or = Wr.context.overInteractive ? .45 : 1,
            Xr = 1400 * (rr => {
              const Wr = Dr(rr, 0, 1);
              return .3 * Wr + .7 * Wr * Wr
            })(Zr) * xr * rr * or;
          Rr += Vr.x / Zr * Xr * mr, gr += Vr.y / Zr * Xr * mr
        }
        const Xr = Math.hypot(Wr.dpad.x, Wr.dpad.y);
        if (Xr > 0) {
          const rr = 500 * xr;
          Rr += Wr.dpad.x / Xr * rr * mr, gr += Wr.dpad.y / Xr * rr * mr
        }
        const nr = Wr.context.magnetTarget;
        if (nr && Zr < .3 && 0 === Xr) {
          const rr = ((rr, Wr, or, mr, xr) => {
            const Vr = Wr.x - rr.x,
              Zr = Wr.y - rr.y,
              dr = Math.hypot(Vr, Zr);
            if (0 === dr) return {
              x: 0,
              y: 0
            };
            const Rr = Math.min(dr, xr * (1 - mr / .3));
            let gr = Vr / dr * Rr,
              Xr = Zr / dr * Rr;
            if (mr > 0) {
              const rr = or.x / mr,
                Wr = or.y / mr,
                xr = gr * rr + Xr * Wr;
              xr < 0 && (gr -= xr * rr, Xr -= xr * Wr)
            }
            return {
              x: gr,
              y: Xr
            }
          })({
            x: Rr,
            y: gr
          }, nr, Vr, Zr, 120 * pr(Wr.viewport) * mr);
          Rr += rr.x, gr += rr.y
        }
        return {
          x: Dr(Rr, 0, Math.max(0, Wr.viewport.width - 1)),
          y: Dr(gr, 0, Math.max(0, Wr.viewport.height - 1)),
          speedRamp: dr
        }
      },
      Qr = rr => {
        const Wr = (0, Br.l)(rr, .2);
        return 0 !== Wr.x || 0 !== Wr.y
      },
      Fr = (rr, Wr) => {
        const or = (0, Br.l)(rr, .2),
          mr = Math.hypot(or.x, or.y);
        if (0 === mr) return {
          x: 0,
          y: 0
        };
        const xr = mr * mr * 1600,
          Vr = Dr(Wr, 0, 100) / 1e3;
        return {
          x: or.x / mr * xr * Vr,
          y: or.y / mr * xr * Vr
        }
      },
      ar = (rr, Wr) => "y" === Wr ? rr.scrollHeight > rr.clientHeight + 1 : rr.scrollWidth > rr.clientWidth + 1,
      Cr = (rr, Wr) => {
        if (!ar(rr, Wr)) return !1;
        const or = getComputedStyle(rr),
          mr = "y" === Wr ? or.overflowY : or.overflowX;
        return "auto" === mr || "scroll" === mr
      },
      Ar = (rr, Wr, or) => {
        for (let Vr = rr instanceof HTMLElement ? rr : null !== (mr = null === rr || void 0 === rr ? void 0 : rr.parentElement) && void 0 !== mr ? mr : null; Vr; Vr = Vr.parentElement) {
          var mr;
          if (Cr(Vr, Wr)) return Vr;
          if (Vr === or) return null
        }
        if (or) return null;
        const xr = document.scrollingElement;
        return xr instanceof HTMLElement && ar(xr, Wr) ? xr : null
      },
      fr = new WeakMap,
      wr = (rr, Wr) => {
        const or = performance.now(),
          mr = fr.get(rr);
        if (mr && mr.axis === Wr && or - mr.atMs < 500 && (!mr.container || mr.container.isConnected)) return mr.container;
        const xr = Or(rr, Wr);
        return fr.set(rr, {
          axis: Wr,
          atMs: or,
          container: xr
        }), xr
      },
      Or = (rr, Wr) => {
        let or = Cr(rr, Wr) ? rr : null,
          mr = or ? or.clientWidth * or.clientHeight : 0;
        for (const xr of rr.querySelectorAll("*")) {
          const rr = xr.clientWidth * xr.clientHeight;
          rr > mr && Cr(xr, Wr) && (or = xr, mr = rr)
        }
        return or
      },
      kr = (rr, Wr, or) => "y" === Wr ? or < 0 ? rr.scrollTop > 0 : rr.scrollTop + rr.clientHeight < rr.scrollHeight - 1 : or < 0 ? rr.scrollLeft > 0 : rr.scrollLeft + rr.clientWidth < rr.scrollWidth - 1,
      hr = (rr, Wr, or) => {
        "y" === Wr ? rr.scrollBy({
          top: or,
          behavior: "instant"
        }) : rr.scrollBy({
          left: or,
          behavior: "instant"
        })
      },
      cr = rr => {
        if (!rr || rr === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Wr = rr.getBoundingClientRect(),
          or = Math.max(0, Wr.left),
          mr = Math.max(0, Wr.top);
        return new DOMRect(or, mr, Math.min(window.innerWidth, Wr.right) - or, Math.min(window.innerHeight, Wr.bottom) - mr)
      },
      br = (rr, Wr) => rr.left < Wr.right && Wr.left < rr.right && rr.top < Wr.bottom && Wr.top < rr.bottom;
    var Gr = or(68),
      tr = or(1247),
      er = or.n(tr),
      Ir = or(1425);
    let vr = 0,
      Mr = !1;
    class Jr {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(rr) {
        this.element = rr, this.shownKey = "", this.gap = null
      }
      show(rr) {
        const Wr = this.element;
        if (!Wr) return;
        const or = rr ? this.keepOnScreen(Wr, rr) : null,
          mr = or ? `${or.left},${or.top},${or.width},${or.height}` : "";
        if (mr === this.shownKey) return;
        const xr = "" === this.shownKey;
        this.shownKey = mr, Wr.classList.toggle("Visible", null !== or), or && (Wr.classList.toggle("Snap", xr), Wr.style.width = `${or.width}px`, Wr.style.height = `${or.height}px`, Wr.style.transform = `translate(${or.left}px, ${or.top}px)`, xr && (Wr.offsetWidth, Wr.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(rr, Wr) {
        var or;
        const mr = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Mr){Mr=!0;const rr=document.createElement("div");rr.setAttribute("aria-hidden","true"),rr.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(rr),new ResizeObserver((()=>{vr++})).observe(rr)}return String(vr)})()}`;
        (null === (or = this.gap) || void 0 === or ? void 0 : or.key) !== mr && (this.gap = {
          px: parseFloat(getComputedStyle(rr).paddingLeft) || 0,
          key: mr
        });
        const xr = this.gap.px + 2,
          Vr = Math.max(Wr.left, xr),
          Zr = Math.max(Wr.top, xr),
          dr = Math.min(Wr.left + Wr.width, window.innerWidth - xr),
          Rr = Math.min(Wr.top + Wr.height, window.innerHeight - xr);
        return dr <= Vr || Rr <= Zr ? Wr : {
          left: Vr,
          top: Zr,
          width: dr - Vr,
          height: Rr - Zr
        }
      }
    }
    const qr = rr => {
      let {
        placer: Wr,
        className: or
      } = rr;
      const mr = (0, Gr.useCallback)((rr => {
        Wr.setElement(rr)
      }), [Wr]);
      return (0, Ir.jsx)("div", {
        ref: mr,
        className: er()("PadReticle", or),
        "aria-hidden": !0
      })
    };
    var Hr = or(11186);
    const ur = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Tr = new class {
      constructor() {
        this.state = ur, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(rr) {
        if (Wr = this.state, or = rr, (Wr.visible || or.visible) && (Wr.visible !== or.visible || Wr.x !== or.x || Wr.y !== or.y || Wr.pressed !== or.pressed)) {
          var Wr, or;
          this.state = rr;
          for (const Wr of this.listeners) Wr(rr)
        }
      }
      hide() {
        this.set(ur)
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    };
    var Yr = or(11191);
    const sr = (rr, Wr) => {
        let {
          kind: or,
          holding: mr,
          hasPress: xr,
          hasBack: Vr,
          slotHasItem: Zr
        } = Wr;
        switch (rr) {
          case "primary":
            return "slot" === or ? "slotPrimary" : "recipe" === or || "button" === or ? xr ? "pressPrimary" : "click" : "textField" === or ? "openKeyboard" : null;
          case "secondary":
            return "slot" === or ? "slotSecondary" : "button" !== or && "recipe" !== or || !xr ? null : "pressSecondary";
          case "quickMove":
            return "slot" === or && Zr ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === or && Zr && !mr ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return mr ? "cancel" : Vr ? "pressBack" : "close"
        }
      },
      yr = rr => {
        const Wr = [];
        if (rr.hotbarPicking) return Wr.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Wr.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Wr;
        if (rr.holding) "slot" === rr.kind ? (Wr.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Wr.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === rr.kind && Wr.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Wr.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Wr.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), rr.openButtonCloses && Wr.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var or;
          "slot" === rr.kind && rr.slotHasItem ? (Wr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Wr.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Wr.push({
            actions: ["inventoryQuickMove"],
            labelKey: rr.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Wr.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Wr.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== rr.kind && "recipe" !== rr.kind || !rr.pressHints ? "button" === rr.kind || "recipe" === rr.kind ? Wr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === rr.kind && Wr.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (rr.pressHints.primary && Wr.push({
            actions: ["inventoryPrimary"],
            labelKey: rr.pressHints.primary
          }), rr.pressHints.secondary && Wr.push({
            actions: ["inventorySecondary"],
            labelKey: rr.pressHints.secondary
          }));
          const mr = null === (or = rr.pressHints) || void 0 === or ? void 0 : or.back;
          mr && Wr.push({
            actions: ["inventoryClose"],
            labelKey: mr
          });
          const xr = [];
          rr.openButtonCloses && xr.push("inventory"), mr || xr.push("inventoryClose"), xr.length > 0 && Wr.push({
            actions: xr,
            labelKey: "inventoryClose"
          })
        }
        return Wr.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), rr.hasCategories ? Wr.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : rr.hasList && Wr.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Wr
      };
    var ir = or(11200),
      Pr = or(2798);
    class jr {
      constructor(rr) {
        this.probes = rr, this.byContainer = new Map, this.byParent = new Map
      }
      find(rr, Wr) {
        const or = Ar(rr, "y", Wr);
        if (!or) return null;
        let mr = this.byContainer.get(or);
        return mr || (this.probes.push({
          element: or,
          rect: mW(or.getBoundingClientRect())
        }), mr = {
          container: or,
          box: cr(or),
          group: oW(or)
        }, this.byContainer.set(or, mr)), mr
      }
      findForParent(rr, Wr) {
        let or = this.byParent.get(rr);
        return void 0 === or && (or = this.find(rr, Wr), this.byParent.set(rr, or)), or
      }
    }
    const rW = new WeakMap;
    let WW = 0;
    const oW = rr => {
        let Wr = rW.get(rr);
        return Wr || (Wr = "el:" + WW++, rW.set(rr, Wr)), Wr
      },
      mW = rr => ({
        left: rr.left,
        top: rr.top,
        width: rr.width,
        height: rr.height
      }),
      xW = rr => rr.width > 0 && rr.height > 0,
      VW = (rr, Wr) => xW(rr) && rr.left + rr.width > 0 && rr.top + rr.height > 0 && rr.left < Wr.width && rr.top < Wr.height,
      ZW = (rr, Wr, or) => {
        const mr = rr.top + rr.height / 2;
        return VW(rr, Wr) && (!or || mr >= or.top && mr <= or.bottom)
      },
      dW = rr => ({
        x: rr.left + rr.width / 2,
        y: rr.top + rr.height / 2
      }),
      RW = (rr, Wr, or) => rr < 0 ? or >= 0 ? 0 : Wr - 1 : ((rr + or) % Wr + Wr) % Wr,
      gW = rr => "Left" === rr || "Right" === rr,
      XW = (rr, Wr, or) => {
        const mr = gW(or),
          xr = mr ? rr.top : rr.left,
          Vr = mr ? rr.height : rr.width,
          Zr = mr ? Wr.top : Wr.left,
          dr = mr ? Wr.height : Wr.width,
          Rr = Math.max(0, Math.max(Zr - (xr + Vr), xr - (Zr + dr)));
        return Vr > 1.5 * dr ? {
          gap: Rr,
          offset: Math.max(0, Zr - xr) + .1 * Math.max(0, xr - Zr)
        } : {
          gap: Rr,
          offset: Math.abs(Zr + dr / 2 - (xr + Vr / 2))
        }
      },
      nW = (rr, Wr, or) => {
        const mr = ((rr, Wr, or) => {
          const mr = dW(rr),
            xr = dW(Wr),
            Vr = gW(or) ? Math.min(rr.width, Wr.width) / 4 : Math.min(rr.height, Wr.height) / 4;
          switch (or) {
            case "Right":
              return xr.x - mr.x >= Vr ? Math.max(0, Wr.left - (rr.left + rr.width)) : null;
            case "Left":
              return mr.x - xr.x >= Vr ? Math.max(0, rr.left - (Wr.left + Wr.width)) : null;
            case "Down":
              return xr.y - mr.y >= Vr ? Math.max(0, Wr.top - (rr.top + rr.height)) : null;
            case "Up":
              return mr.y - xr.y >= Vr ? Math.max(0, rr.top - (Wr.top + Wr.height)) : null
          }
        })(rr, Wr, or);
        if (null === mr) return null;
        const xr = XW(rr, Wr, or);
        return mr + 3 * xr.gap + .5 * xr.offset
      },
      SW = (rr, Wr) => Wr.visible || null !== Wr.scrollGroup && Wr.scrollGroup === rr.scrollGroup,
      EW = (rr, Wr, or, mr) => {
        let xr = null,
          Vr = 1 / 0;
        for (const Zr of Wr) {
          if (Zr.key === rr.key || !SW(rr, Zr) || !mr(Zr)) continue;
          const Wr = nW(rr.rect, Zr.rect, or);
          null !== Wr && Wr < Vr && (xr = Zr, Vr = Wr)
        }
        return xr
      },
      BW = (rr, Wr, or) => {
        const mr = EW(rr, Wr, or, (() => !0));
        if (!mr || gW(or) || null === rr.scrollGroup || mr.scrollGroup === rr.scrollGroup) return mr;
        const xr = EW(rr, Wr, or, (Wr => 0 === XW(rr.rect, Wr.rect, or).gap));
        return null !== xr && void 0 !== xr ? xr : mr
      },
      NW = (rr, Wr, or) => {
        let mr = null,
          xr = 1 / 0;
        for (const Vr of Wr) {
          if (!Vr.visible || or && !or(Vr)) continue;
          const Wr = dW(Vr.rect),
            Zr = Math.hypot(Wr.x - rr.x, Wr.y - rr.y);
          Zr < xr && (mr = Vr, xr = Zr)
        }
        return mr
      },
      UW = rr => {
        const {
          rect: Wr,
          clip: or
        } = rr;
        if (!or) return Wr;
        const mr = Math.max(Wr.left, or.left),
          xr = Math.max(Wr.top, or.top);
        return {
          left: mr,
          top: xr,
          width: Math.min(Wr.left + Wr.width, or.left + or.width) - mr,
          height: Math.min(Wr.top + Wr.height, or.top + or.height) - xr
        }
      },
      zW = (rr, Wr) => Wr.x >= rr.left && Wr.x < rr.left + rr.width && Wr.y >= rr.top && Wr.y < rr.top + rr.height,
      DW = (rr, Wr) => {
        let or = null,
          mr = 1 / 0;
        for (const xr of Wr) {
          const Wr = UW(xr);
          (xr.visible || xr.clip) && zW(Wr, rr) && (Wr.width * Wr.height < mr && (or = xr, mr = Wr.width * Wr.height))
        }
        return or
      },
      pW = rr => {
        let Wr = null;
        for (const or of rr) {
          if (!or.visible) continue;
          if (!Wr) {
            Wr = or;
            continue
          }
          const rr = Math.min(Wr.rect.height, or.rect.height) / 2,
            mr = or.rect.top - Wr.rect.top;
          (mr < -rr || Math.abs(mr) <= rr && or.rect.left < Wr.rect.left) && (Wr = or)
        }
        return Wr
      },
      KW = (rr, Wr, or, mr, xr) => {
        const Vr = xr % Wr,
          Zr = Math.floor(xr / Wr);
        return {
          left: rr.left + Vr * or,
          top: rr.top + Zr * mr,
          width: rr.width,
          height: rr.height
        }
      },
      LW = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      lW = ".LazyLoadedItemWrapper",
      QW = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      FW = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      aW = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      CW = rr => rr.hasAttribute("data-inven-idx") ? "slot" : rr.hasAttribute("data-recipe-key") ? "recipe" : rr.hasAttribute("data-craft-ingredient") || (0, Pr.x)(rr) ? "info" : (0, Hr.K)(rr) ? "textField" : "button",
      AW = (rr, Wr) => "slot" === Wr ? Number(rr.getAttribute("data-inven-idx")) : null,
      fW = rr => rr.matches(lW) ? rr.querySelector(QW) : rr,
      wW = rr => {
        var Wr, or;
        return {
          element: rr,
          recipe: null !== (Wr = rr && (null === (or = fW(rr)) || void 0 === or ? void 0 : or.getAttribute("data-recipe-key"))) && void 0 !== Wr ? Wr : null
        }
      },
      OW = rr => {
        const Wr = fW(rr);
        if (!Wr) return {
          kind: "pending",
          idx: null
        };
        const or = CW(Wr);
        return {
          kind: or,
          idx: AW(Wr, or)
        }
      },
      kW = rr => {
        const Wr = [];
        for (const [or, mr] of FW) {
          rr.matches(mr) && Wr.push([or, rr]);
          for (const xr of rr.querySelectorAll(mr)) Wr.push([or, xr])
        }
        return Wr
      },
      hW = (rr, Wr) => {
        for (const [or, mr] of rr)
          if (mr.contains(Wr)) return or;
        return "other"
      },
      cW = (rr, Wr, or, mr, xr, Vr, Zr, dr) => {
        var Rr;
        const gr = rr.children,
          Xr = mW(gr[0].getBoundingClientRect()),
          nr = [{
            element: gr[0],
            rect: Xr
          }];
        if (Vr.push(nr[0]), 0 === Xr.width || 0 === Xr.height) return;
        let Sr = 1;
        for (; Sr < gr.length && Math.abs(gr[Sr].getBoundingClientRect().top - Xr.top) < 1;) Sr++;
        const Er = rr => {
            const Wr = {
              element: gr[rr],
              rect: mW(gr[rr].getBoundingClientRect())
            };
            return Vr.push(Wr), nr.push(Wr), Wr.rect
          },
          Br = Sr > 1 ? Er(1).left - Xr.left : Xr.width,
          Nr = gr.length > Sr ? Er(Sr).top - Xr.top : Xr.height,
          Ur = Zr.find(rr, Wr);
        let zr = null;
        if (Ur) {
          var Dr;
          const {
            container: rr,
            box: Wr
          } = Ur;
          zr = null !== (Dr = dr.get(rr)) && void 0 !== Dr ? Dr : null, zr || (zr = {
            top: rr.scrollTop,
            left: rr.scrollLeft,
            box: Wr,
            viewport: mr,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, dr.set(rr, zr)), zr.probes.push(...nr)
        }
        const pr = xr.length;
        for (let Qr = 0; Qr < gr.length; Qr++) {
          var Kr, Lr, lr;
          const rr = gr[Qr],
            Wr = KW(Xr, Sr, Br, Nr, Qr),
            Vr = rr.firstElementChild ? rr.querySelector(QW) : null,
            Zr = Vr ? CW(Vr) : "pending";
          xr.push({
            key: oW(rr),
            rect: Wr,
            panel: or,
            scrollGroup: null !== (Kr = null === Ur || void 0 === Ur ? void 0 : Ur.group) && void 0 !== Kr ? Kr : null,
            visible: ZW(Wr, mr, null === Ur || void 0 === Ur ? void 0 : Ur.box),
            clip: null !== (Lr = null === Ur || void 0 === Ur ? void 0 : Ur.box) && void 0 !== Lr ? Lr : null,
            element: rr,
            kind: Zr,
            idx: Vr ? AW(Vr, Zr) : null,
            scrollContainer: null !== (lr = null === Ur || void 0 === Ur ? void 0 : Ur.container) && void 0 !== lr ? lr : null
          })
        }
        null === (Rr = zr) || void 0 === Rr || Rr.targets.push(...xr.slice(pr))
      },
      bW = rr => rr instanceof Element && null !== rr.closest(lW),
      GW = rr => null !== rr.scrollContainer && bW(rr.element);
    class tW {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(rr, Wr, or, mr) {
        this.latched = {
          source: rr,
          focusKey: Wr,
          sinceMs: or,
          hold: {
            id: ++this.presses,
            holdMs: mr
          }
        }
      }
      update(rr, Wr, or) {
        const mr = this.latched;
        return mr ? rr && Wr === mr.focusKey ? or - mr.sinceMs < mr.hold.holdMs ? null : (this.latched = null, mr.source) : (this.latched = null, null) : null
      }
      getHold() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.latched) || void 0 === Wr ? void 0 : Wr.hold) && void 0 !== rr ? rr : null
      }
      reset() {
        this.latched = null
      }
    }
    var eW = or(11206);
    const IW = {
        kind: "none"
      },
      vW = rr => ({
        x: rr.clientX,
        y: rr.clientY
      }),
      MW = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class JW {
      constructor() {
        this.hovered = IW, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(rr, Wr, or, mr, xr) {
        const Vr = null !== Wr ? {
            kind: "slot",
            idx: Wr
          } : or ? {
            kind: "element",
            element: or
          } : IW,
          Zr = `${xr}|${Math.round(mr.clientX)},${Math.round(mr.clientY)}`,
          dr = (Rr = this.hovered, gr = Vr, "slot" === Rr.kind && "slot" === gr.kind ? Rr.idx === gr.idx : "element" === Rr.kind && "element" === gr.kind ? Rr.element === gr.element : Rr.kind === gr.kind);
        var Rr, gr;
        if (dr && Zr === this.signature) return;
        const Xr = !dr || xr !== this.holding || "" === this.signature;
        this.signature = Zr, this.holding = xr, this.lastPoint = mr;
        const nr = this.hovered;
        if (this.hovered = Vr, "slot" === Vr.kind) return this.leaveElement(nr, null, mr), void(Xr ? rr.hover(Vr.idx, mr) : rr.moveTo(mr));
        if (dr) return void("element" === Vr.kind ? (0, Hr.n)(Vr.element, Vr.element, vW(mr)) : rr.hover(null, mr));
        rr.hover(null, mr);
        const Sr = "element" === Vr.kind ? Vr.element : null;
        "element" === nr.kind ? (0, Hr.n)(nr.element, Sr, vW(mr)) : Sr && (0, Hr.n)(null, Sr, vW(mr))
      }
      invalidate() {
        this.signature = ""
      }
      clear(rr) {
        const Wr = this.hovered;
        this.hovered = IW, this.signature = "", "none" !== Wr.kind && (this.leaveElement(Wr, null, this.lastPoint), rr && "slot" === Wr.kind && rr.hover(null, this.lastPoint))
      }
      leaveElement(rr, Wr, or) {
        "element" === rr.kind && (0, Hr.n)(rr.element, Wr, vW(or))
      }
    }
    class qW {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(rr, Wr) {
        Qr(rr) && (this.lastTiltedMs = Wr)
      }
      allowsClick(rr) {
        return rr - this.lastTiltedMs > 150
      }
    }
    class HW {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(rr) {
        return 0 !== (0, Br.l)(rr, .2).y
      }
      step(rr, Wr, or) {
        rr !== this.container && (this.container = rr, this.remainder = 0);
        const mr = Fr(Wr, or).y;
        if (0 === mr) return this.remainder = 0, !1;
        const xr = this.remainder + mr,
          Vr = Math.trunc(xr);
        if (this.remainder = xr - Vr, 0 === Vr) return !1;
        const Zr = rr.scrollTop;
        return rr.scrollTop = Zr + Vr, rr.scrollTop !== Zr
      }
      current() {
        var rr;
        return null !== (rr = this.container) && void 0 !== rr && rr.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var uW = or(11212);
    const TW = "[data-pad-inventory-default]",
      YW = ".HotBarGameItemsContainer .InvenItem.Selected",
      sW = {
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
      yW = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      iW = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      PW = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      jW = [...iW, ...PW],
      ro = () => {
        return rr = (0, Xr.h)("inventory"), !jW.map(Xr.h).includes(rr) && !(0, Br.F)(rr);
        var rr
      },
      Wo = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      oo = (rr, Wr) => {
        const or = !(null === Wr || void 0 === Wr || !Wr.isHolding());
        return function(rr, Wr) {
          const or = rr.find((rr => rr.visible && Wr(rr)));
          if (or) return or;
          for (var mr = arguments.length, xr = new Array(mr > 2 ? mr - 2 : 0), Vr = 2; Vr < mr; Vr++) xr[Vr - 2] = arguments[Vr];
          for (const Zr of xr) {
            const Wr = pW(rr.filter(Zr));
            if (Wr) return Wr
          }
          return pW(rr)
        }(rr, (rr => {
          const {
            element: Wr
          } = rr;
          return Wr.matches(TW) || null !== Wr.querySelector(TW) || Wr.matches(YW)
        }), (rr => "slot" === rr.kind ? or || null !== rr.idx && !(null === Wr || void 0 === Wr || !Wr.hasItemAt(rr.idx)) : "recipe" === rr.kind || "pending" === rr.kind), (rr => "slot" === rr.kind || "button" === rr.kind))
      };
    class mo {
      constructor() {
        this.set = null, this.observer = new MutationObserver((rr => {
          rr.some((rr => !bW(rr.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = rr => {
          this.scrolled(rr.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const rr = [],
              Wr = [];
            let or = !1;
            const mr = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              xr = new Map,
              Vr = new jr(Wr);
            for (const nr of document.querySelectorAll(LW)) {
              const Xr = kW(nr);
              or ||= null !== nr.querySelector(".CreativeCategoryTab");
              for (const or of nr.querySelectorAll(`${lW}:first-child`)) {
                const Zr = or.parentElement;
                cW(Zr, nr, hW(Xr, Zr), mr, rr, Wr, Vr, xr)
              }
              for (const or of nr.querySelectorAll(QW)) {
                var Zr, dr, Rr, gr;
                if (or.closest(lW) || or.closest("[data-pad-ignore]")) continue;
                const Sr = null === (Zr = or.parentElement) || void 0 === Zr ? void 0 : Zr.closest(QW);
                if (Sr && nr.contains(Sr)) continue;
                const Er = CW(or),
                  Br = AW(or, Er);
                if (-1 === Br) continue;
                const Nr = mW(or.getBoundingClientRect());
                Wr.push({
                  element: or,
                  rect: Nr
                });
                const Ur = Vr.findForParent(or.parentElement, nr),
                  zr = Ur && !xr.has(Ur.container) ? Ur : null;
                (zr ? xW(Nr) : VW(Nr, mr)) && rr.push({
                  key: oW(or),
                  rect: Nr,
                  panel: hW(Xr, or),
                  scrollGroup: null !== (dr = null === zr || void 0 === zr ? void 0 : zr.group) && void 0 !== dr ? dr : null,
                  visible: ZW(Nr, mr, null === zr || void 0 === zr ? void 0 : zr.box),
                  clip: null !== (Rr = null === zr || void 0 === zr ? void 0 : zr.box) && void 0 !== Rr ? Rr : null,
                  element: or,
                  kind: Er,
                  idx: Br,
                  scrollContainer: null !== (gr = null === zr || void 0 === zr ? void 0 : zr.container) && void 0 !== gr ? gr : null
                })
              }
            }
            for (const [nr, Sr] of xr) Sr.holdsOthers = Wr.some((rr => rr.element !== nr && nr.contains(rr.element) && !rr.element.closest(lW)));
            const Xr = new Map;
            for (const nr of rr) Xr.set(nr.element, nr);
            return {
              targets: rr,
              byElement: Xr,
              hasCategories: or,
              probes: Wr,
              scrollers: xr
            }
          })(), this.observer.disconnect();
          for (const rr of document.querySelectorAll(LW)) this.observer.observe(rr, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(rr) {
        !this.set || rr instanceof Element && ((rr, Wr) => {
          const or = rr.scrollers.get(Wr);
          if (!or || or.holdsOthers || Wr.scrollLeft !== or.left) return !1;
          const mr = Wr.scrollTop - or.top;
          if (0 === mr) return !0;
          or.top = Wr.scrollTop;
          for (const xr of or.probes) xr.rect.top -= mr;
          for (const xr of or.targets) xr.rect.top -= mr, xr.visible = ZW(xr.rect, or.viewport, or.box);
          return !0
        })(this.set, rr) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((rr => {
          return Wr = rr.rect, or = rr.element.getBoundingClientRect(), !(Wr.left === or.left && Wr.top === or.top && Wr.width === or.width && Wr.height === or.height);
          var Wr, or
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const xo = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Br.C.map((rr => [rr, (0, Nr.c)(Br.D)]))), this.stickRepeat = new Br.c((0, Nr.c)(Br.eb)), this.pageUpTimer = (0, Nr.c)(Br.Y), this.pageDownTimer = (0, Nr.c)(Br.Y), this.stickGate = new Lr, this.pointer = null, this.activePress = null, this.dropLatch = new tW, this.scroller = new HW, this.scrollStickClick = new qW, this.hover = new JW, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Jr, this.targets = new mo, this.hasCategories = !1, this.wasShowing = !1, this.state = eW.c, this.isActive = () => (0, ir.i)(), this.isShowing = () => "inventory" === nr.b.getActiveConsumerName() && (0, Er.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, ir.g)()), (0, ir.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var rr;
            this.reopenSlotIdx = null !== (rr = this.focused ? OW(this.focused).idx : null) && void 0 !== rr ? rr : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ir.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = rr => {
            (0, dr.unstable_batchedUpdates)((() => {
              this.frame(rr)
            }))
          }, this.shouldBlockRealPointer = rr => rr.isTrusted && !(0, zr.q)(rr) && this.isShowing(), this.noteRealPointer = rr => {
            rr instanceof MouseEvent && rr.isTrusted && !(0, zr.q)(rr) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = rr.clientX, this.lastRealPointer.y = rr.clientY)
          }, this.wakePressActs = rr => {
            var Wr;
            return rr === (0, Xr.h)("inventoryClose") ? !(null !== (Wr = (0, ir.g)()) && void 0 !== Wr && Wr.isHolding()) : !(rr !== (0, Xr.h)("inventory") || !ro()) || ((0, Br.F)(rr) ? this.isNavButton(rr) : PW.some((Wr => (0, Xr.h)(Wr) === rr)))
          }
        }
        frame(rr) {
          var Wr, or, mr, xr, Vr;
          const Zr = (0, ir.g)();
          if (!(0, Er.k)()) return void(this.wasShowing && (this.endInteraction(Zr), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), rr.wokeDevice && this.focusWakePointer(!(null === Zr || void 0 === Zr || !Zr.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Sr.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const dr = performance.now();
          this.handleNavigation(rr, dr), this.handlePanels(rr), this.handlePaging(rr, dr), this.handleScroll(rr), this.handleButtons(rr, dr, Zr), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Rr = this.ensureFocus(),
            gr = this.focusContext(Zr);
          this.ring.show(Rr);
          const nr = "slot" === gr.kind ? gr.idx : null,
            Br = null !== (Wr = null === (or = gr.actionElement) || void 0 === or ? void 0 : or.querySelector(".DoCraftItem")) && void 0 !== Wr ? Wr : gr.actionElement;
          this.pointer ? (this.hover.sync(Zr, nr, Br, ((rr, Wr) => {
            const or = Wr ? MW() : 0;
            return {
              clientX: rr.x - or,
              clientY: rr.y - or
            }
          })(this.pointer, gr.holding), gr.holding), Tr.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: rr.isHeld((0, Xr.h)("inventoryPrimary"))
          })) : Rr && this.focused && this.hover.sync(Zr, nr, Br, ((rr, Wr) => {
            if (!Wr) return {
              clientX: rr.left + rr.width - 10,
              clientY: rr.top + rr.height / 2 - 10
            };
            const or = MW();
            return {
              clientX: rr.left + rr.width / 2 - or,
              clientY: rr.top + rr.height / 2 - or
            }
          })(Rr, gr.holding), gr.holding), this.publishState({
            showing: !0,
            kind: gr.kind,
            holding: gr.holding,
            slotHasItem: gr.slotHasItem,
            pressHints: null !== (mr = null === (xr = gr.press) || void 0 === xr ? void 0 : xr.hints) && void 0 !== mr ? mr : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && GW(this.focusTarget),
            openButtonCloses: ro(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === gr.kind && !(null === (Vr = gr.actionElement) || void 0 === Vr || !Vr.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(rr) {
          var Wr;
          const or = (0, Er.b)();
          if (!or) return;
          this.targets.revalidate();
          const mr = this.getTargets().targets;
          this.setFocus(null !== (Wr = DW(or, mr)) && void 0 !== Wr ? Wr : rr ? NW(or, mr, (rr => {
            let {
              rect: Wr
            } = rr;
            const mr = Math.max(Wr.left - or.x, 0, or.x - (Wr.left + Wr.width)),
              xr = Math.max(Wr.top - or.y, 0, or.y - (Wr.top + Wr.height));
            return Math.hypot(mr, xr) <= Math.min(Wr.width, Wr.height) / 2
          })) : null, !1), "cursor" === (0, Sr.h)().inventoryNavigation && (this.pointer = {
            x: or.x,
            y: or.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const rr = this.lastRealPointer;
          if (!rr || "keyboardMouse" !== Rr.d.get("activeInputDevice")) return;
          const Wr = document.elementFromPoint(rr.x, rr.y);
          Wr && (0, Hr.n)(null, Wr, rr)
        }
        endInteraction(rr) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Wr of this.dpadTimers.values()) Wr.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(rr), this.ring.hide(), this.releasePointer(), this.publishState(eW.c)
        }
        getTargets() {
          const rr = this.targets.get();
          return this.hasCategories = rr.hasCategories, rr
        }
        currentTarget() {
          var rr;
          return this.focused && null !== (rr = this.getTargets().byElement.get(this.focused)) && void 0 !== rr ? rr : null
        }
        readFocusRect() {
          const rr = this.focused;
          if (null === rr || void 0 === rr || !rr.isConnected || !rr.closest(LW)) return null;
          const Wr = rr.getBoundingClientRect();
          return Wr.width > 0 && Wr.height > 0 ? {
            left: Wr.left,
            top: Wr.top,
            width: Wr.width,
            height: Wr.height
          } : null
        }
        ensureFocus() {
          const rr = this.readFocusRect();
          if (rr || this.pointer) return rr;
          const {
            targets: Wr,
            byElement: or
          } = this.getTargets();
          let mr = null,
            xr = !1;
          if (this.lastRect) mr = NW(dW(this.lastRect), Wr);
          else {
            var Vr, Zr;
            const rr = ((rr, Wr) => {
                const or = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return or ? oo(rr.filter((rr => or.contains(rr.element))), Wr) : null
              })(Wr, (0, ir.g)()),
              dr = Wr.find((rr => null !== rr.idx && rr.idx === this.reopenSlotIdx)),
              Rr = document.querySelector(YW);
            xr = null !== rr || void 0 !== dr, mr = null !== (Vr = null !== (Zr = null !== rr && void 0 !== rr ? rr : dr) && void 0 !== Zr ? Zr : Rr && or.get(Rr)) && void 0 !== Vr ? Vr : pW(Wr)
          }
          return this.setFocus(mr, xr), this.lastRect
        }
        setFocus(rr) {
          let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          rr && (this.focused = rr.element, this.focusTarget = rr, this.panelMemory.set(rr.panel, rr.element), Wr && rr.scrollContainer && ((rr, Wr) => {
            const or = rr.getBoundingClientRect(),
              mr = cr(Wr),
              xr = Wr.scrollTop;
            return or.top < mr.top ? Wr.scrollTop -= mr.top - or.top : or.bottom > mr.bottom && (Wr.scrollTop += or.bottom - mr.bottom), Wr.scrollTop !== xr
          })(rr.element, rr.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Sr.h)().inventoryNavigation) {
              if (this.lastRect) {
                const rr = dW(this.lastRect);
                this.pointer = {
                  x: rr.x,
                  y: rr.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const rr = this.lastRect ? dW(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: rr.x,
            y: rr.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Tr.hide()
        }
        hoverAtPointer() {
          var rr;
          const Wr = DW(this.pointer, this.getTargets().targets);
          this.focusTarget = Wr, (null === Wr || void 0 === Wr ? void 0 : Wr.element) !== this.focused && (this.focused = null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.element) && void 0 !== rr ? rr : null, Wr && (this.panelMemory.set(Wr.panel, Wr.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(rr, Wr) {
          const or = this.focusTarget,
            mr = or && (0, Sr.h)().cursorMagnetism ? dW(UW(or)) : null;
          this.pointer = lr(this.pointer, {
            stick: rr.leftStick,
            moveDeadzone: (0, Sr.h)().moveDeadzone,
            dpad: Wr,
            dtMs: rr.dtMs,
            cursorSpeedPercent: (0, Sr.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: mr
            }
          })
        }
        move(rr) {
          this.targets.revalidate();
          const Wr = this.currentTarget();
          Wr && this.setFocus(BW(Wr, this.getTargets().targets, rr))
        }
        step(rr) {
          const Wr = this.pointer;
          if (Wr && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((rr, Wr, or) => {
            var mr;
            const xr = {
              key: "",
              rect: {
                left: rr.x,
                top: rr.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (mr = BW(xr, Wr, or)) && void 0 !== mr ? mr : NW(rr, Wr)
          })(Wr, this.getTargets().targets, rr));
          this.move(rr)
        }
        isNavButton(rr) {
          return !iW.some((Wr => (0, Xr.h)(Wr) === rr)) && !(rr === (0, Xr.h)("inventory") && ro())
        }
        handleNavigation(rr, Wr) {
          const or = (0, Sr.h)().inventoryNavigation,
            mr = {
              x: 0,
              y: 0
            };
          let xr = null;
          for (const Rr of Br.C) {
            const Vr = this.isNavButton(Rr) && rr.isHeld(Rr);
            Vr && (mr.x += sW[Rr].x, mr.y += sW[Rr].y), this.dpadTimers.get(Rr).update(Vr, Wr) && "cursor" !== or && (xr ??= Rr)
          }
          const Vr = this.stickGate.update(rr.leftStick, (0, Sr.h)().moveDeadzone);
          if (xr && (this.step(xr), this.stickGate.lock()), "slot" !== or) {
            const Wr = ((rr, Wr, or, mr) => "hybrid" !== rr ? "cursor" === rr : !mr && (Wr || or))(or, null !== this.pointer, Vr, null !== xr);
            return Wr && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(rr, "cursor" === or ? mr : {
              x: 0,
              y: 0
            }))
          }
          const Zr = (0, Br.l)(rr.leftStick, (0, Sr.h)().moveDeadzone),
            dr = this.stickRepeat.update(Vr ? (0, Br.fb)(Zr) : null, Wr);
          dr && this.move(dr)
        }
        applyCategoryPlace() {
          const rr = this.placeAfterCategory;
          if (!rr) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Wr = NW(dW(rr.rect), this.getTargets().targets, (Wr => Wr.scrollGroup === rr.scrollGroup));
          this.setFocus(Wr, !1)
        }
        applyFocusRequest() {
          const rr = (0, ir.s)();
          rr && (this.targets.invalidate(), this.setFocus((0, ir.c)(this.getTargets().targets, rr)))
        }
        handlePanels(rr) {
          var Wr, or, mr;
          const xr = rr.wasPressed((0, Xr.h)("inventoryPanelPrevious")),
            Vr = rr.wasPressed((0, Xr.h)("inventoryPanelNext"));
          if (!xr && !Vr) return;
          const {
            targets: Zr
          } = this.getTargets(), dr = (Rr = ((rr, Wr) => {
            const or = [];
            for (const xr of rr) xr.visible && !or.includes(xr.panel) && or.push(xr.panel);
            const mr = rr => {
              const mr = Wr.indexOf(rr);
              return -1 === mr ? Wr.length + or.indexOf(rr) : mr
            };
            return or.sort(((rr, Wr) => mr(rr) - mr(Wr)))
          })(Zr, aW), gr = null !== (Wr = null === (or = this.focusTarget) || void 0 === or ? void 0 : or.panel) && void 0 !== Wr ? Wr : null, nr = Vr ? 1 : -1, 0 === Rr.length ? null : Rr[RW(null === gr ? -1 : Rr.indexOf(gr), Rr.length, nr)]);
          var Rr, gr, nr;
          if (null === dr) return;
          const Sr = this.panelMemory.get(dr),
            Er = Zr.filter((rr => rr.panel === dr)),
            Br = null !== (mr = Er.find((rr => rr.element === Sr && rr.visible))) && void 0 !== mr ? mr : oo(Er, (0, ir.g)());
          this.setFocus(Br)
        }
        handlePaging(rr, Wr) {
          const or = (0, Xr.h)("menuPageUp"),
            mr = (0, Xr.h)("menuPageDown"),
            xr = this.pageUpTimer.update(rr.isHeld(or), Wr),
            Vr = this.pageDownTimer.update(rr.isHeld(mr), Wr);
          if (!xr && !Vr) return;
          const Zr = Vr ? 1 : -1;
          if (!rr.wasPressed(Vr ? mr : or) && this.hasCategories) return;
          if ((rr => {
              const Wr = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Wr.length) return !1;
              const or = Wr.findIndex((rr => rr.classList.contains("Selected"))),
                mr = Wr[RW(or, Wr.length, rr)];
              return (0, Hr.m)(mr, (0, Hr.C)(mr)), !0
            })(Zr)) {
            var dr, Rr;
            this.targets.invalidate();
            const rr = null !== (dr = null === (Rr = this.focusTarget) || void 0 === Rr ? void 0 : Rr.scrollGroup) && void 0 !== dr ? dr : null,
              Wr = this.readFocusRect();
            return void(this.placeAfterCategory = null !== rr && Wr && !this.pointer ? {
              rect: Wr,
              scrollGroup: rr
            } : null)
          }
          const {
            targets: gr
          } = this.getTargets(), nr = this.currentTarget(), Sr = nr && GW(nr) ? nr : gr.find((rr => GW(rr) && rr.visible));
          if (!Sr) return;
          const Er = ((rr, Wr, or, mr) => {
            if (null === rr.scrollGroup) return null;
            const xr = dW(rr.rect),
              Vr = xr.x,
              Zr = xr.y + ("Down" === or ? mr : -mr);
            let dr = null,
              Rr = 1 / 0;
            for (const gr of Wr) {
              if (gr.scrollGroup !== rr.scrollGroup || gr.key === rr.key) continue;
              const Wr = dW(gr.rect);
              if ("Down" === or ? Wr.y <= xr.y : Wr.y >= xr.y) continue;
              const mr = Math.hypot(Wr.x - Vr, Wr.y - Zr);
              mr < Rr && (dr = gr, Rr = mr)
            }
            return dr
          })(Sr, gr, Zr > 0 ? "Down" : "Up", Sr.scrollContainer.clientHeight);
          this.setFocus(null !== Er && void 0 !== Er ? Er : Sr)
        }
        handleScroll(rr) {
          var Wr, or, mr, xr, Vr, Zr;
          if (!this.scroller.isScrolling(rr.rightStick)) return void this.scroller.reset();
          const {
            targets: dr
          } = this.getTargets(), Rr = this.pointer, gr = !Rr && this.focusTarget && GW(this.focusTarget) ? this.focusTarget.scrollContainer : null, Xr = Rr && (null === (Wr = dr.find((rr => rr.clip && zW(rr.clip, Rr)))) || void 0 === Wr ? void 0 : Wr.scrollContainer), nr = null !== (or = null !== (mr = null !== (xr = this.scroller.current()) && void 0 !== xr ? xr : Xr) && void 0 !== mr ? mr : gr) && void 0 !== or ? or : null === (Vr = dr.find(GW)) || void 0 === Vr ? void 0 : Vr.scrollContainer;
          if (!nr || !this.scroller.step(nr, rr.rightStick, rr.dtMs)) return;
          this.targets.scrolled(nr);
          const Sr = Rr || (null === (Zr = this.focusTarget) || void 0 === Zr ? void 0 : Zr.scrollContainer) !== nr ? null : this.readFocusRect();
          if (!Sr) return;
          const Er = cr(nr),
            Br = dW(Sr);
          if (Br.y < Er.top || Br.y > Er.bottom) {
            const rr = this.focusTarget.scrollGroup,
              Wr = NW(Br, this.getTargets().targets, (Wr => Wr.scrollGroup === rr));
            this.setFocus(Wr, !1)
          }
        }
        focusContext(rr) {
          const {
            kind: Wr,
            idx: or
          } = this.focused ? OW(this.focused) : {
            kind: null,
            idx: null
          }, mr = this.focused ? fW(this.focused) : null, xr = mr ? (0, uW.d)(mr) : null;
          return {
            kind: Wr,
            idx: or,
            actionElement: mr,
            press: xr,
            hasPress: null !== xr,
            hasBack: !(null === xr || void 0 === xr || !xr.back),
            holding: rr.isHolding(),
            slotHasItem: null !== or && rr.hasItemAt(or)
          }
        }
        handleButtons(rr, Wr, or) {
          var mr, xr;
          if (!this.activePress || rr.isHeld(this.activePress.button) && (mr = this.activePress.target, xr = this.focused, null !== mr.recipe ? wW(xr).recipe === mr.recipe : xr === mr.element) || this.releasePress(), this.scrollStickClick.update(rr.rightStick, Wr), !this.handleHotbarPick(rr, or)) {
            for (const [mr, xr] of yW) {
              const Vr = (0, Xr.h)(xr);
              if (!rr.wasPressed(Vr) || "openButton" === mr && !ro()) continue;
              if ("RS" === Vr && !this.scrollStickClick.allowsClick(Wr)) continue;
              const Zr = this.focusContext(or),
                dr = sr(mr, Zr);
              dr && this.runIntent(dr, Zr, Vr, or)
            }
            this.handleDrop(rr, Wr, or)
          }
        }
        handleHotbarPick(rr, Wr) {
          const or = this.hotbarPick;
          if (!or) return !1;
          const mr = rr.wasPressed((0, Xr.h)("inventoryPrimary")) || rr.wasPressed((0, Xr.h)("inventoryHotbarSwap"));
          if (!mr && !rr.wasPressed((0, Xr.h)("inventoryClose")) && !Wr.isHolding()) return !(rr.wasPressed((0, Xr.h)("inventory")) && ro());
          const xr = this.focusTarget;
          mr && "hotbar" === (null === xr || void 0 === xr ? void 0 : xr.panel) && null !== xr.idx && xr.idx !== or.idx && (Wr.swapWithHotbar(xr.idx, or.idx), this.afterAction()), this.hotbarPick = null;
          const Vr = or.element.isConnected ? this.getTargets().byElement.get(or.element) : void 0;
          return Vr && this.setFocus(Vr), !0
        }
        startHotbarPick(rr) {
          var Wr;
          const {
            targets: or,
            byElement: mr
          } = this.getTargets(), xr = document.querySelector(YW), Vr = null !== (Wr = xr && mr.get(xr)) && void 0 !== Wr ? Wr : or.find((rr => "hotbar" === rr.panel));
          Vr && this.focused && (this.hotbarPick = {
            idx: rr,
            element: this.focused
          }, this.setFocus(Vr))
        }
        focusKey() {
          return this.focused ? oW(this.focused) : null
        }
        handleDrop(rr, Wr, or) {
          const mr = (0, Xr.h)("inventoryDrop");
          if (rr.wasPressed(mr)) {
            const rr = (xr = this.focusContext(or)).holding ? {
              kind: "held"
            } : "slot" === xr.kind && xr.slotHasItem && null !== xr.idx ? {
              kind: "slot",
              idx: xr.idx
            } : null;
            return void(rr && (this.dropFrom(rr, !1, or), this.dropLatch.press(rr, this.focusKey(), Wr, Ur.c[(0, Sr.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var xr;
          const Vr = this.dropLatch.update(rr.isHeld(mr), this.focusKey(), Wr);
          Vr && ((rr, Wr, or) => "held" === rr.kind ? Wr : !Wr && or(rr.idx))(Vr, or.isHolding(), or.hasItemAt) && (this.dropFrom(Vr, !0, or), this.afterAction())
        }
        dropFrom(rr, Wr, or) {
          "held" === rr.kind ? or.dropHeld(Wr, this.slotPoint()) : or.dropSlot(rr.idx, Wr)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (rr => {
            const Wr = dW(rr);
            return {
              clientX: Wr.x,
              clientY: Wr.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(rr, Wr, or, mr) {
          const xr = Wr.idx,
            Vr = Wr.actionElement;
          switch (Vr && Wo.has(rr) && (0, zr.s)(Vr), rr) {
            case "slotPrimary":
              mr.primary(xr, this.slotPoint());
              break;
            case "slotSecondary":
              mr.secondary(xr, this.slotPoint());
              break;
            case "slotQuickMove":
              mr.quickMove(xr, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(xr);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Wr.press, "pressPrimary" === rr ? "primary" : "secondary", or);
              break;
            case "click":
              (0, Hr.m)(Vr, (0, Hr.C)(Vr));
              break;
            case "openKeyboard":
              (0, Hr.K)(Vr) && (0, Hr.J)(Vr);
              break;
            case "pressBack":
              Wr.press.back();
              break;
            case "cancel":
              mr.cancel();
              break;
            case "close":
              return this.releasePress(), void mr.close()
          }
          this.afterAction()
        }
        startPress(rr, Wr, or) {
          this.releasePress(), rr.press(Wr) && (this.activePress = {
            handlers: rr,
            button: or,
            target: wW(this.focused)
          })
        }
        releasePress() {
          var rr, Wr, or;
          null === (rr = this.activePress) || void 0 === rr || null === (Wr = (or = rr.handlers).release) || void 0 === Wr || Wr.call(or), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(rr) {
          ((rr, Wr) => {
            var or, mr, xr, Vr, Zr, dr;
            return rr.showing === Wr.showing && rr.kind === Wr.kind && rr.holding === Wr.holding && rr.slotHasItem === Wr.slotHasItem && (null === (or = rr.pressHints) || void 0 === or ? void 0 : or.primary) === (null === (mr = Wr.pressHints) || void 0 === mr ? void 0 : mr.primary) && (null === (xr = rr.pressHints) || void 0 === xr ? void 0 : xr.secondary) === (null === (Vr = Wr.pressHints) || void 0 === Vr ? void 0 : Vr.secondary) && (null === (Zr = rr.pressHints) || void 0 === Zr ? void 0 : Zr.back) === (null === (dr = Wr.pressHints) || void 0 === dr ? void 0 : dr.back) && rr.hasCategories === Wr.hasCategories && rr.hasList === Wr.hasList && rr.openButtonCloses === Wr.openButtonCloses && rr.steppingSlots === Wr.steppingSlots && rr.hotbarPicking === Wr.hotbarPicking && rr.quickMoveToHotbar === Wr.quickMoveToHotbar && rr.dropStackHold === Wr.dropStackHold
          })(rr, this.state) || (this.state = rr, gr.l.Un(eW.g, rr))
        }
      },
      Vo = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Zo = or(11214),
      Ro = or(412),
      go = or(1920),
      Xo = or(10662);
    const no = "[data-pad-secondary]",
      So = rr => rr instanceof HTMLElement && (0, Pr.s)(rr) && !(0, Pr.x)(rr),
      Eo = rr => {
        const Wr = rr.querySelector(no);
        if (Wr && So(Wr)) return Wr;
        for (const xr of null !== (or = null === (mr = rr.parentElement) || void 0 === mr ? void 0 : mr.children) && void 0 !== or ? or : []) {
          var or, mr;
          if (xr !== rr && xr.matches(no) && So(xr)) return xr
        }
        return null
      },
      Bo = (rr, Wr, or, mr) => Math.max(0, Math.max(rr, or) - Math.min(Wr, mr)),
      No = (rr, Wr, or, mr) => Math.max(0, Math.min(Wr, mr) - Math.max(rr, or)),
      Uo = (rr, Wr, or) => {
        const mr = (rr.left + rr.right) / 2,
          xr = (rr.top + rr.bottom) / 2,
          Vr = (Wr.left + Wr.right) / 2,
          Zr = (Wr.top + Wr.bottom) / 2;
        if ("Left" === or || "Right" === or) {
          const dr = "Right" === or ? 1 : -1;
          return {
            forwardGap: "Right" === or ? Wr.left - rr.right : rr.left - Wr.right,
            centreForward: (Vr - mr) * dr,
            sidewaysGap: Bo(rr.top, rr.bottom, Wr.top, Wr.bottom),
            sidewaysOverlap: No(rr.top, rr.bottom, Wr.top, Wr.bottom),
            centreSideways: Math.abs(Zr - xr),
            startSideways: Math.abs(Wr.top - rr.top),
            fromSidewaysSize: rr.bottom - rr.top,
            toSidewaysSize: Wr.bottom - Wr.top,
            toLength: Wr.right - Wr.left
          }
        }
        const dr = "Down" === or ? 1 : -1;
        return {
          forwardGap: "Down" === or ? Wr.top - rr.bottom : rr.top - Wr.bottom,
          centreForward: (Zr - xr) * dr,
          sidewaysGap: Bo(rr.left, rr.right, Wr.left, Wr.right),
          sidewaysOverlap: No(rr.left, rr.right, Wr.left, Wr.right),
          centreSideways: Math.abs(Vr - mr),
          startSideways: Math.abs(Wr.left - rr.left),
          fromSidewaysSize: rr.right - rr.left,
          toSidewaysSize: Wr.right - Wr.left,
          toLength: Wr.bottom - Wr.top
        }
      },
      zo = rr => rr.centreForward > .5 && rr.forwardGap >= -rr.toLength / 2,
      Do = rr => {
        const Wr = rr.sidewaysOverlap > 0 ? 0 : 2 * rr.fromSidewaysSize,
          or = rr.fromSidewaysSize > 1.5 * rr.toSidewaysSize ? rr.startSideways : rr.centreSideways;
        return Math.max(0, rr.forwardGap) + 3 * rr.sidewaysGap + Wr + .1 * or
      },
      po = (rr, Wr) => No(rr.top, rr.bottom, Wr.top, Wr.bottom) > 0 || Wr.bottom - Wr.top > Wr.right - Wr.left,
      Ko = (rr, Wr, or, mr, xr, Vr) => {
        const Zr = xr ? Qo(rr, Wr, or, xr) : new Set,
          dr = ao(rr, Wr, or, Zr);
        return dr < 0 && Zr.size > 0 && Vr ? Lo(rr, Wr, or, Vr) : mr && dr >= 0 ? Fo(rr, Wr, or, mr, dr, Zr) : dr
      },
      Lo = (rr, Wr, or, mr) => {
        const xr = new Set,
          Vr = ao(rr, Wr, "Up", xr) >= 0,
          Zr = ao(rr, Wr, "Down", xr) >= 0,
          dr = new Set;
        return Wr.forEach(((Wr, or) => {
          const xr = Wr.top + Wr.bottom < rr.top + rr.bottom;
          mr[or] && !(xr ? Vr : Zr) || dr.add(or)
        })), ao(rr, Wr, or, dr)
      },
      Qo = (rr, Wr, or, mr) => {
        const xr = new Set;
        return "Left" !== or && "Right" !== or || Wr.forEach(((Wr, or) => {
          mr[or] && No(rr.top, rr.bottom, Wr.top, Wr.bottom) <= 0 && xr.add(or)
        })), xr
      },
      Fo = (rr, Wr, or, mr, xr, Vr) => {
        const Zr = Uo(rr, Wr[xr], or).forwardGap;
        let dr = xr,
          Rr = mr[xr],
          gr = 1 / 0;
        return Wr.forEach(((Wr, Xr) => {
          const nr = mr[Xr];
          if (Vr.has(Xr) || nr < Rr || nr === Rr && dr === xr) return;
          const Sr = Uo(rr, Wr, or);
          if (!zo(Sr) || Sr.forwardGap < 0 || Sr.forwardGap >= Zr) return;
          const Er = Do(Sr);
          (nr > Rr || Er < gr) && (dr = Xr, Rr = nr, gr = Er)
        })), dr
      },
      ao = (rr, Wr, or, mr) => {
        let xr = -1,
          Vr = 1 / 0;
        if (Wr.forEach(((Wr, Zr) => {
            const dr = ((rr, Wr, or) => {
              const mr = Uo(rr, Wr, or);
              if (!zo(mr)) return null;
              const xr = Math.max(0, mr.forwardGap);
              return mr.sidewaysOverlap <= 0 && mr.sidewaysGap > 2 * (xr + 1) ? null : Do(mr)
            })(rr, Wr, or);
            null !== dr && dr < Vr && !mr.has(Zr) && (Vr = dr, xr = Zr)
          })), xr < 0) return -1;
        const Zr = Wr[xr],
          dr = Uo(rr, Zr, or).forwardGap;
        let Rr = dr,
          gr = xr;
        return Wr.forEach(((Wr, Vr) => {
          if (Vr === xr || mr.has(Vr) || !((rr, Wr, or) => {
              const mr = "Left" === or || "Right" === or,
                xr = mr ? No(rr.top, rr.bottom, Wr.top, Wr.bottom) : No(rr.left, rr.right, Wr.left, Wr.right),
                Vr = mr ? Math.min(rr.bottom - rr.top, Wr.bottom - Wr.top) : Math.min(rr.right - rr.left, Wr.right - Wr.left);
              return xr > 0 && xr >= Vr / 2
            })(Wr, Zr, or)) return;
          const Xr = Uo(rr, Wr, or);
          zo(Xr) && Xr.forwardGap + Xr.toLength <= dr + 1 && Xr.forwardGap < Rr && (Rr = Xr.forwardGap, gr = Vr)
        })), gr
      },
      Co = (rr, Wr) => {
        let or = -1,
          mr = 1 / 0;
        return Wr.forEach(((Wr, xr) => {
          const Vr = Math.max(Wr.left - rr.x, 0, rr.x - Wr.right),
            Zr = Math.max(Wr.top - rr.y, 0, rr.y - Wr.bottom),
            dr = Math.hypot(Vr, Zr);
          dr < mr && (mr = dr, or = xr)
        })), or
      },
      Ao = (rr, Wr) => {
        const or = Math.min(rr.bottom - rr.top, Wr.bottom - Wr.top) / 2;
        return Math.abs(rr.top - Wr.top) > or ? rr.top - Wr.top : rr.left - Wr.left
      },
      fo = rr => {
        let Wr = -1;
        for (let or = 0; or < rr.length; or++)(Wr < 0 || Ao(rr[or], rr[Wr]) < 0) && (Wr = or);
        return Wr
      };
    var wo = or(2018),
      Oo = or(11218),
      ko = or(11226);
    const ho = rr => {
        if ("death" !== rr || "inGame" !== Rr.d.get("gameState") || "off" === (0, Sr.h)().quickChat || null === (0, wo.b)()) return !1;
        const Wr = (0, Xr.h)("chat");
        return Wr !== (0, Xr.h)("menuConfirm") && Wr !== (0, Xr.h)("menuBack")
      },
      co = new Oo.c;
    var bo = or(5970),
      Go = or(11231),
      to = or(11235);
    const eo = rr => {
        let Wr = null;
        for (const or of rr.querySelectorAll("[data-pad-tabs]"))(0, Pr.s)(or) && (!Wr || Number(or.dataset.padTabs) < Number(Wr.dataset.padTabs)) && (Wr = or);
        return Wr
      },
      Io = (rr, Wr, or, mr) => {
        rr.focusWhenFound((() => {
          const xr = rr.pickInitial(Wr);
          if (xr && !or.has(xr) && (null === mr || void 0 === mr || !mr.contains(xr))) return xr;
          const Vr = ((rr, Wr) => {
              const or = Wr => rr.getEnabledCandidates(Wr).filter((rr => !rr.closest("[data-pad-tabs]")));
              for (const mr of (0, Pr.k)(Wr)) {
                const rr = or(mr);
                if (rr.length > 0) return rr
              }
              return or(Wr)
            })(rr, Wr).filter((rr => !or.has(rr))),
            Zr = fo(Vr.map((rr => rr.getBoundingClientRect())));
          return Zr >= 0 ? Vr[Zr] : null
        }), 3e3)
      },
      vo = (rr, Wr, or, mr) => {
        var xr;
        const Vr = ((rr, Wr) => {
          if (0 === rr.length) return null;
          const or = rr.findIndex((rr => "true" === rr.dataset.padSelected));
          return or < 0 ? Wr > 0 ? rr[0] : rr[rr.length - 1] : rr[(or + Wr + rr.length) % rr.length]
        })([...or.querySelectorAll("[data-pad-tab]")].filter((rr => (0, Pr.s)(rr) && !(0, Pr.x)(rr))), mr);
        if (!Vr) return;
        const Zr = null !== (xr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== xr ? xr : null,
          dr = !(null === Zr || void 0 === Zr || !Zr.isConnected) && or.contains(Zr),
          Rr = rr && !dr ? new Set(rr.getEnabledCandidates(Wr)) : null;
        (0, Hr.c)(Vr), rr && (Rr ? Io(rr, Wr, Rr, or) : rr.setFocus(Vr, {
          byUser: !0
        }))
      },
      Mo = rr => {
        var Wr;
        const or = cr(null !== (Wr = Ar(rr, "x")) && void 0 !== Wr ? Wr : rr),
          mr = (0, Pr.h)(rr).filter((rr => !(0, Pr.x)(rr))),
          xr = mr.filter((rr => br(rr.getBoundingClientRect(), or)));
        return (xr.length > 0 ? xr : mr).sort(((rr, Wr) => Ao(rr.getBoundingClientRect(), Wr.getBoundingClientRect())))
      },
      Jo = (rr, Wr, or) => {
        const mr = [...Wr.querySelectorAll("[data-pad-row]")].filter(Pr.s),
          xr = rr.getFocused(),
          Vr = xr ? mr.findIndex((rr => rr.contains(xr))) : -1;
        let Zr = 0,
          dr = or > 0 ? 0 : mr.length - 1;
        if (Vr >= 0 && xr) Zr = Math.max(0, Mo(mr[Vr]).indexOf(xr)), dr = Vr + or;
        else if (xr) {
          const rr = xr.getBoundingClientRect(),
            Wr = mr.map((Wr => {
              const mr = Wr.getBoundingClientRect();
              return or > 0 ? mr.top >= rr.top : mr.bottom <= rr.bottom
            }));
          dr = or > 0 ? Wr.indexOf(!0) : Wr.lastIndexOf(!0)
        }
        for (let Rr = dr; Rr >= 0 && Rr < mr.length; Rr += or) {
          const Wr = Mo(mr[Rr]);
          if (Wr.length > 0) return void rr.setFocus(Wr[Math.min(Zr, Wr.length - 1)], {
            byUser: !0
          })
        }
      },
      qo = (rr, Wr, or) => {
        var mr, xr;
        const Vr = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.getFocused()) && void 0 !== mr ? mr : null,
          Zr = null !== Vr && void 0 !== Vr && Vr.closest("[data-pad-row]") ? "x" : "y",
          dr = null !== (xr = Vr ? Ar(Vr, Zr, Wr) : null) && void 0 !== xr ? xr : wr(Wr, Zr);
        if (!dr) return;
        const Rr = Vr ? (0, Hr.C)(Vr) : null;
        if (hr(dr, Zr, or * ("y" === Zr ? dr.clientHeight : dr.clientWidth) * .85), !rr || !Rr) return;
        const gr = cr(dr),
          Xr = rr.getEnabledCandidates(Wr).filter((rr => dr.contains(rr) && br(rr.getBoundingClientRect(), gr))),
          nr = Co(Rr, Xr.map((rr => rr.getBoundingClientRect())));
        nr >= 0 && rr.setFocus(Xr[nr], {
          scroll: !1,
          byUser: !0
        })
      };
    let Ho = null;
    const uo = (rr, Wr) => {
        var or, mr;
        const xr = Wr.querySelector("[data-pad-friends-column]"),
          Vr = rr.getFocused();
        if (!xr || !Vr || !xr.contains(Vr)) return !1;
        const Zr = rr.getEnabledCandidates(Wr).filter((rr => !xr.contains(rr))),
          dr = Co((0, Hr.C)(Vr), Zr.map((rr => rr.getBoundingClientRect()))),
          Rr = null === (or = Ho) || void 0 === or ? void 0 : or.deref();
        return rr.setFocus(null !== Rr && void 0 !== Rr && Rr.isConnected ? Rr : null !== (mr = Zr[dr]) && void 0 !== mr ? mr : null, {
          byUser: !0
        }), !0
      },
      To = rr => {
        const Wr = (0, Xr.h)(rr);
        return (0, Br.F)(Wr) || Xo.s.some((rr => (0, Xr.h)(rr) === Wr)) ? null : Wr
      },
      Yo = (rr, Wr) => {
        const or = To(Wr);
        return null !== or && rr.wasPressed(or)
      },
      so = function(rr, Wr, or) {
        let mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const xr = (rr => {
            var Wr, or;
            return null !== (Wr = null === (or = eo(rr)) || void 0 === or ? void 0 : or.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Wr ? Wr : null
          })(Wr),
          Vr = rr && xr ? new Set(rr.getEnabledCandidates(Wr)) : null;
        (0, Zo.c)(), or === Ro.o.SETTINGS && (0, go.k)(Rr.d.get("openEverythingMenuName")) ? Rr.d.set({
          openEverythingMenuName: or
        }) : (0, go.K)((0, to.b)("padMenuShortcut"), or, mr), rr && Vr && xr && Io(rr, Wr, Vr, xr.closest("[data-pad-tabs]"))
      },
      yo = rr => null !== rr.closest(".Dropdown-root") || null !== rr.querySelector(".Dropdown-root.is-open"),
      io = rr => null !== (0, Go.c)() && "popup" !== rr.layer.kind && !eo(rr.root) && !yo(rr.root),
      Po = (0, Nr.c)(Br.Y),
      jo = (0, Nr.c)(Br.Y),
      rm = (rr, Wr, or) => {
        if (((rr, Wr) => {
            const or = (0, Xr.h)("chat");
            return ho(Wr) && rr.isHeld(or) ? "hold" === co.update(rr.wasPressed(or), rr.isHeld(or), performance.now(), Ur.c[(0, Sr.h)().tapHoldTime].wheelMs) && (nr.b.consumeButton(or), gr.l.Un(ko.l), !0) : (co.release(), !1)
          })(Wr, or.layer.kind)) return !0;
        const mr = or.root;
        for (const [Zr, dr] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Wr.wasPressed((0, Xr.h)(Zr))) {
            const Wr = yo(mr) ? null : eo(mr);
            if (Wr) vo(rr, mr, Wr, dr);
            else if (io(or)) {
              var xr;
              const Wr = rr ? new Set(rr.getEnabledCandidates(mr)) : null;
              null !== (xr = (0, Go.c)()) && void 0 !== xr && xr(dr) && rr && Wr && Io(rr, mr, Wr, null)
            } else rr && Jo(rr, mr, dr);
            return !0
          } for (const [Zr, dr, Rr] of [
            ["menuPageUp", -1, Po],
            ["menuPageDown", 1, jo]
          ]) {
          const or = (0, Xr.h)(Zr);
          if (Wr.wasPressed(or) && Rr.reset(), Rr.update(Wr.isHeld(or), performance.now())) return qo(rr, mr, dr), !0
        }
        const Vr = "popup" === or.layer.kind;
        return Yo(Wr, "pause") ? (Vr || (0, go.r)() && "menu" !== or.layer.kind || so(rr, mr, (0, go.r)() ? Ro.o.SETTINGS : (0, bo.c)()), !0) : !!Yo(Wr, "leaderboard") && ("home" === or.layer.kind ? (rr => {
          const Wr = [...rr.querySelectorAll("[data-pad-notifications]")].find(Pr.s);
          Wr && (0, Hr.c)(Wr)
        })(mr) : Vr || so(rr, mr, Ro.o.LOBBY_LEADERBOARD, "inGame" === Rr.d.get("gameState")), !0)
      },
      Wm = (rr, Wr, or) => {
        if (rm(rr, Wr, or)) return !0;
        const mr = "home" === or.layer.kind;
        if (Wr.wasPressed((0, Xr.h)("menuSecondary"))) {
          const Wr = rr.getFocused(),
            xr = Wr ? Eo(Wr) : null;
          if (xr) return (0, Hr.c)(xr), !0;
          if (mr) {
            const Wr = or.root.querySelector("[data-pad-search] input");
            return Wr && (0, Pr.w)(Wr, or.root) ? (rr.setFocus(Wr, {
              byUser: !0
            }), (0, Hr.c)(Wr)) : Rr.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!mr || !Yo(Wr, "inventory")) && (((rr, Wr) => {
          var or, mr;
          const xr = Wr.querySelector("[data-pad-friends-column]");
          if (!xr || !(0, Pr.s)(xr)) return void(0, go.K)((0, to.b)("padMenuShortcut"), Ro.o.SOCIAL);
          if (uo(rr, Wr)) return;
          const Vr = null !== (or = null === (mr = xr.querySelector("[data-pad-friends-start]")) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : -1 / 0,
            Zr = rr.getEnabledCandidates(xr),
            dr = Zr.filter((rr => rr.getBoundingClientRect().top >= Vr)),
            Rr = dr.length > 0 ? dr : Zr,
            gr = fo(Rr.map((rr => rr.getBoundingClientRect())));
          rr.setFocus(gr >= 0 ? Rr[gr] : null, {
            byUser: !0
          })
        })(rr, or.root), !0)
      },
      om = rr => {
        var Wr, or, mr;
        const xr = (0, Hr.E)(rr);
        if (null !== xr) return xr;
        const Vr = (null !== (Wr = null !== (or = null !== (mr = rr.getAttribute("aria-label")) && void 0 !== mr ? mr : rr.getAttribute("title")) && void 0 !== or ? or : rr.textContent) && void 0 !== Wr ? Wr : "").replace(/\s+/g, " ").trim();
        return Vr ? `${rr.tagName}:${Vr.slice(0,100)}` : null
      };
    class mm {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(rr) {
        const Wr = this.history.indexOf(rr);
        if (Wr >= 0) {
          for (const rr of this.history.splice(Wr + 1)) this.remembered.delete(rr);
          return !0
        }
        return this.remembered.delete(rr), this.history.push(rr), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(rr) {
        this.remembered.delete(rr);
        const Wr = this.history.indexOf(rr);
        Wr >= 0 && this.history.splice(Wr, 1)
      }
      remember(rr, Wr, or, mr) {
        const xr = om(Wr),
          Vr = (0, Hr.E)(Wr),
          Zr = null !== Vr && ((rr, Wr) => {
            let or = 0;
            for (const mr of rr.querySelectorAll("[data-pad-key], [href]"))
              if ((mr.getAttribute("data-pad-key") === Wr || mr.getAttribute("href") === Wr) && (or++, or > 1)) return !0;
            return !1
          })(or, Vr) ? Math.max(0, this.twins(mr(), Vr).indexOf(Wr)) : 0;
        this.remembered.set(rr, {
          element: new WeakRef(Wr),
          identity: xr,
          ordinal: Zr
        })
      }
      has(rr) {
        return this.remembered.has(rr)
      }
      recall(rr, Wr) {
        var or, mr;
        const xr = this.remembered.get(rr);
        if (!xr) return null;
        const Vr = xr.element.deref();
        if (Vr && Wr.includes(Vr)) return Vr;
        if (null === xr.identity) return null;
        const Zr = this.twins(Wr, xr.identity);
        return null !== (or = null !== (mr = Zr[xr.ordinal]) && void 0 !== mr ? mr : Zr[0]) && void 0 !== or ? or : null
      }
      twins(rr, Wr) {
        return rr.filter((rr => om(rr) === Wr))
      }
    }
    var xm = or(1407);
    const Vm = rr => {
        const Wr = [];
        let or = rr;
        for (; or && or !== document.body;) {
          const rr = getComputedStyle(or).zIndex;
          "auto" !== rr && Wr.push(Number(rr) || 0), or = or.parentElement
        }
        return Wr.reverse()
      },
      Zm = (rr, Wr) => {
        const or = ((rr, Wr) => {
          const or = Math.max(rr.length, Wr.length);
          for (let Vr = 0; Vr < or; Vr++) {
            var mr, xr;
            const or = (null !== (mr = rr[Vr]) && void 0 !== mr ? mr : 0) - (null !== (xr = Wr[Vr]) && void 0 !== xr ? xr : 0);
            if (0 !== or) return or
          }
          return 0
        })(Vm(rr), Vm(Wr));
        if (0 !== or) return or > 0;
        if (rr.contains(Wr)) return !1;
        if (Wr.contains(rr)) return !0;
        const mr = rr.compareDocumentPosition(Wr);
        return !!(mr & Node.DOCUMENT_POSITION_PRECEDING) || !(mr & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      dm = (rr, Wr) => {
        var or;
        return null !== (or = Zm(rr.root, Wr.root)) && void 0 !== or ? or : rr.order > Wr.order
      },
      Rm = (rr, Wr) => Wr.some((Wr => !Wr.contains(rr) && !rr.contains(Wr) && !0 === Zm(Wr, rr)));
    let gm = null,
      Xm = null,
      nm = -1;
    const Sm = () => {
        var rr;
        const Wr = null === (rr = document.timeline) || void 0 === rr ? void 0 : rr.currentTime,
          or = "number" === typeof Wr ? Wr : null;
        if (null !== or && or === Xm && nm === (0, xm.e)()) return gm;
        let mr = null;
        const xr = [],
          Vr = [...document.querySelectorAll("[data-pad-covers]")].filter(Pr.s);
        for (const Zr of (0, xm.h)()) {
          const rr = Zr.getRoot(),
            Wr = !!rr && (0, Pr.s)(rr) && !Rm(rr, Vr);
          if (Zr.shown && !Wr && xr.push(Zr), Zr.shown = Wr, !rr || !Wr) continue;
          const or = {
            layer: Zr,
            root: rr,
            order: Zr.order
          };
          mr && !dm(or, mr) || (mr = or)
        }
        gm = mr, Xm = or, nm = (0, xm.e)();
        for (const Zr of xr)(0, xm.i)(Zr);
        return gm
      },
      Em = () => {
        const rr = Sm();
        return !(null === rr || void 0 === rr || !rr.layer.close) && (rr.layer.close(), Xm = null, !0)
      },
      Bm = () => {
        var rr, Wr;
        return null !== (rr = null === (Wr = Sm()) || void 0 === Wr ? void 0 : Wr.root) && void 0 !== rr ? rr : null
      },
      Nm = rr => rr ? {
        ...rr,
        root: Bm()
      } : null;
    let Um = null,
      zm = null,
      Dm = (0, Sr.h)().menuNavigation,
      pm = null;
    const Km = new Lr;
    let Lm = null;
    gr.l.subscribe(Sr.d, (() => {
      const rr = (0, Sr.h)().menuNavigation;
      rr !== Dm && (Dm = rr, Um = null, zm = null)
    }));
    const lm = () => {
        var rr;
        return null !== (rr = Um) && void 0 !== rr ? rr : (0, Sr.h)().menuNavigation
      },
      Qm = rr => {
        if (Am()) {
          if (pm = Nm(rr), "hybrid" === lm()) return Km.lock(), void(zm = zm ? null : Bm());
          Um = "focus" === lm() ? "cursor" : "focus"
        }
      },
      Fm = () => {
        const rr = pm;
        return pm = null, rr
      };
    let am = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Cm = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const or = am.root === rr,
          mr = or ? am.firstSeenMs : Wr,
          xr = am.has || Wr - mr > 1e3;
        return (!or || !xr || Wr - am.atMs > 250) && (am = {
          root: rr,
          firstSeenMs: mr,
          atMs: Wr,
          has: (0, Pr.n)(rr)
        }), am.has
      },
      Am = () => {
        const rr = Bm();
        return null !== rr && Cm(rr)
      },
      fm = () => {
        const rr = Sm();
        return zm && (null === rr || void 0 === rr ? void 0 : rr.root) !== zm && (zm = null), (rr => {
          let {
            mode: Wr,
            hasLayer: or,
            hasCandidates: mr,
            hybridCursorEngaged: xr
          } = rr;
          return or ? "cursor" !== Wr && mr() ? "hybrid" === Wr && xr ? "cursor" : "focus" : "cursor" : null
        })({
          mode: lm(),
          hasLayer: null !== rr,
          hasCandidates: () => null !== rr && Cm(rr.root),
          hybridCursorEngaged: null !== zm
        })
      },
      wm = () => "hybrid" === lm() && Am(),
      Om = "pad-focused";
    var km = or(6282),
      hm = or(8890);
    const cm = "[data-pad-destructive]",
      bm = `${cm}, [data-pad-back]`,
      Gm = rr => ({
        rect: rr.getBoundingClientRect(),
        destructive: rr.matches(cm),
        closes: null !== rr.closest("[data-pad-close-button]"),
        unavailable: rr.matches("[data-pad-unavailable]")
      }),
      tm = rr => {
        let {
          destructive: Wr,
          closes: or,
          unavailable: mr
        } = rr;
        return Wr ? or ? 2 : 3 : mr ? 1 : 0
      },
      em = rr => {
        let Wr = -1;
        for (let or = 0; or < rr.length; or++) {
          if (Wr < 0) {
            Wr = or;
            continue
          }
          const mr = rr[or],
            xr = rr[Wr];
          tm(mr) === tm(xr) ? Ao(mr.rect, xr.rect) < 0 && (Wr = or) : tm(mr) < tm(xr) && (Wr = or)
        }
        return Wr
      },
      Im = "[data-pad-tabs]",
      Mm = "[data-pad-tab]",
      Jm = (rr, Wr) => {
        const or = rr.querySelector(`${Mm}[data-pad-selected='true']`);
        return or && Wr.includes(or) ? or : null
      },
      qm = (rr, Wr) => {
        let or = Wr;
        for (let mr = Wr.parentElement; mr && !mr.contains(rr); mr = mr.parentElement) or = mr;
        return or
      };
    class Hm {
      constructor() {
        this.contentReturn = null
      }
      redirect(rr, Wr, or, mr) {
        var xr, Vr;
        const Zr = rr.closest(Im),
          dr = Wr.closest(Im);
        var Rr;
        if (dr && dr !== Zr) return Zr || (this.contentReturn = new WeakRef(rr)), null !== (Rr = Jm(dr, or)) && void 0 !== Rr ? Rr : Wr;
        if (!Zr || dr) return Wr;
        const gr = qm(rr, Wr),
          Xr = null === (xr = this.contentReturn) || void 0 === xr ? void 0 : xr.deref();
        return Xr && gr.contains(Xr) && or.includes(Xr) ? Xr : null !== (Vr = this.pickRegionStart(gr, Ar(Wr, "y", mr), or)) && void 0 !== Vr ? Vr : Wr
      }
      findTabContent(rr, Wr, or) {
        const mr = rr.closest(Im);
        if (!mr || !rr.matches(Mm) || mr.contains(Wr)) return null;
        const xr = Wr.closest(Im);
        if (xr && Number(xr.dataset.padTabs) <= Number(mr.dataset.padTabs)) return null;
        const Vr = qm(rr, Wr);
        return or.some((rr => Vr.contains(rr) && !rr.closest(bm))) || !Wr.closest(bm) ? Vr : null
      }
      pickContentStart(rr, Wr, or) {
        return this.contentReturn = null, this.pickRegionStart(rr, Ar(rr, "y", or), Wr)
      }
      pickReplacedContentStart(rr, Wr, or, mr) {
        if (!Wr.contains(rr)) return null;
        const xr = qm(Wr, rr),
          Vr = or.filter((rr => Wr.contains(rr) && !xr.contains(rr) && !rr.closest(bm)));
        return 0 === Vr.length ? null : (this.contentReturn = null, this.pickRegionStart(Wr, Ar(Vr[0], "y", mr), Vr))
      }
      backToStrip(rr, Wr, or) {
        if (rr.closest(Im)) return null;
        const mr = eo(or);
        for (const xr of or.querySelectorAll(Im)) {
          if (Number(xr.dataset.padTabs) <= 1 || xr === mr) continue;
          const Vr = Jm(xr, Wr),
            Zr = Vr ? qm(rr, xr).parentElement : null;
          if (Vr && Zr && Zr !== or && or.contains(Zr)) return this.contentReturn = new WeakRef(rr), Vr
        }
        return null
      }
      pickRegionStart(rr, Wr, or) {
        const mr = cr(Wr),
          xr = rr => {
            const Wr = or.filter((Wr => rr.contains(Wr) && !Wr.closest(Im) && br(Wr.getBoundingClientRect(), mr))),
              xr = em(Wr.map(Gm));
            return xr >= 0 ? Wr[xr] : null
          };
        for (const Vr of (0, Pr.k)(rr)) {
          const rr = xr(Vr);
          if (rr) return rr
        }
        for (const Vr of rr.querySelectorAll(Im)) {
          const rr = Jm(Vr, or);
          if (rr) return rr
        }
        return xr(rr)
      }
    }
    const um = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Tm = ".Dropdown-root.is-open > .Dropdown-menu",
      Ym = "[data-pad-no-step-in]",
      sm = "[data-pad-tabs]",
      ym = "[data-pad-press-area]",
      im = rr => {
        let Wr = rr;
        for (let or = 0; Wr && or <= 4; or++, Wr = Wr.parentElement) {
          const or = Wr.querySelector(".CircleInfo");
          if (or) return Wr === rr || Wr.querySelectorAll(Pr.d).length <= 1 ? or : null;
          if (Wr !== rr && Wr.querySelectorAll(Pr.d).length > 1) return null
        }
        return null
      },
      Pm = (rr, Wr, or) => {
        (0, Hr.n)(rr, Wr, or);
        const mr = null !== rr && void 0 !== rr && rr.isConnected ? im(rr) : null,
          xr = im(Wr);
        mr !== xr && (0, Hr.n)(mr, xr, xr ? (0, Hr.C)(xr) : or, {
          leaveBelow: rr,
          enterBelow: Wr
        })
      },
      jm = rr => rr.getBoundingClientRect(),
      rx = (rr, Wr, or) => {
        const mr = new Set(or);
        for (let xr = rr; xr; xr = xr === Wr ? null : xr.parentElement)
          if (mr.has(xr)) return xr;
        return null
      },
      Wx = (rr, Wr) => !rr.root || rr.root === Wr || Wr.matches(Tm) && rr.root.contains(Wr);
    const ox = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new mm, this.tabStripNav = new Hm, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Nr.c)(Br.r), this.dpadRepeats = new Map(Br.C.map((rr => [rr, (0, Nr.c)(Br.D)]))), this.stickRepeat = new Br.c((0, Nr.c)(Br.eb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const rr = nr.b.register({
            name: "focus",
            isActive: () => (0, Er.k)() && "focus" === fm(),
            onFrame: rr => {
              this.onFrame(rr)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: rr => (0, nr.c)(rr) || rr === (0, Xr.h)("menuConfirm") && (0, Hr.I)((0, Er.b)())
          }),
          Wr = (0, xm.j)((rr => {
            const Wr = (0, xm.p)(rr);
            null === rr.memoryKey && this.memory.forget(Wr), Wr === this.layerKey && (this.layerKey = null)
          }));
        let or = -1 / 0;
        const mr = Zr.f.onFrame((rr => {
            (0, Er.k)() || rr.timestampMs - or < 100 || (or = rr.timestampMs, Sm())
          })),
          xr = rr => {
            rr.isTrusted && rr.target instanceof Element && Zr.f.getActivePad() && this.noteChosenStop(rr.target)
          };
        return document.addEventListener("click", xr, !0), () => {
          rr(), Wr(), mr(), document.removeEventListener("click", xr, !0), this.deactivate()
        }
      }
      noteChosenStop(rr) {
        var Wr, or;
        const mr = Sm();
        if (!mr || !mr.root.contains(rr)) return;
        const xr = null !== (Wr = null === (or = rr.closest(".Dropdown-root")) || void 0 === or ? void 0 : or.querySelector(".Dropdown-control")) && void 0 !== Wr ? Wr : rr,
          Vr = rx(xr, mr.root, this.getEnabledCandidates(mr.root));
        if (!Vr) return;
        const Zr = (0, xm.p)(mr.layer);
        Zr === this.layerKey && mr.root === this.layerRoot || this.beginLayer(mr, Zr), this.wasActive ? this.setFocus(Vr, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Vr, this.lastFocusedCentre = (0, Hr.C)(Vr), this.rememberFocus(Vr), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      deactivate() {
        var rr;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const rr of this.dpadRepeats.values()) rr.reset();
          this.stickRepeat.reset(), null !== (rr = this.focused) && void 0 !== rr && rr.isConnected && Pm(this.focused, null, (0, Hr.C)(this.focused)), this.notify()
        }
      }
      setFocus(rr) {
        var Wr;
        let {
          scroll: or = !0,
          byUser: mr = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (mr && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), rr === this.focused) return;
        const xr = null !== (Wr = this.focused) && void 0 !== Wr && Wr.isConnected ? this.focused : null;
        if (this.focused = rr, rr) {
          or && (rr.classList.add(Om), rr.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), mr && ((rr, Wr) => {
            const or = Wr.closest("[data-pad-friends-column]");
            or && rr && !or.contains(rr) && (Ho = new WeakRef(rr))
          })(xr, rr);
          const Wr = (0, Hr.C)(rr);
          this.lastFocusedCentre = Wr, this.movedInLayer && this.rememberFocus(rr), Pm(xr, rr, Wr), "false" === rr.getAttribute("aria-pressed") && rr.closest("[data-pad-select-on-focus]") && (0, Hr.c)(rr)
        } else xr && Pm(xr, null, (0, Hr.C)(xr));
        this.notify()
      }
      rememberFocus(rr) {
        const Wr = this.layerRoot;
        this.layerKey && Wr && this.memory.remember(this.layerKey, rr, Wr, (() => this.getEnabledCandidates(Wr)))
      }
      noteCursorActivation(rr) {
        const Wr = Sm();
        if (!Wr || !Wr.root.contains(rr)) return;
        const or = this.getEnabledCandidates(Wr.root),
          mr = new Set(or);
        let xr = rr;
        for (; xr && !mr.has(xr);) xr = xr === Wr.root ? null : xr.parentElement;
        if (!(xr instanceof HTMLElement)) return;
        const Vr = (0, xm.p)(Wr.layer);
        this.memory.enter(Vr), this.memory.remember(Vr, xr, Wr.root, (() => or))
      }
      notePageEnteredByCursor(rr) {
        return this.memory.enter(rr)
      }
      recallStop(rr, Wr) {
        return this.findRemembered(rr, Wr)
      }
      focusWhenFound(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: rr,
          untilMs: performance.now() + Wr,
          holdWhile: or
        }
      }
      getEnabledCandidates(rr) {
        return (0, Pr.h)(rr).filter((rr => !(0, Pr.x)(rr)))
      }
      onFrame(rr) {
        var Wr;
        const or = Sm();
        if (!or) return;
        const mr = null !== (Wr = this.findOpenDropdown(or)) && void 0 !== Wr ? Wr : or,
          xr = performance.now(),
          Vr = (0, xm.p)(mr.layer);
        if (Vr !== this.layerKey || mr.root !== this.layerRoot) {
          const Wr = this.focused;
          if (null !== this.layerKey && mr.root === this.layerRoot && Wr && (0, Pr.w)(Wr, mr.root)) this.continueLayer(Vr, Wr), this.wasActive || this.resume(mr.root, xr);
          else {
            const Wr = !this.wasActive && !rr.wokeDevice,
              Zr = "death" === this.layerKind || Wr,
              dr = this.enterLayer(mr, Vr);
            "popup" !== mr.layer.kind || mr !== or || dr ? "menu" === mr.layer.kind && Zr && "inGame" === Rr.d.get("gameState") && !(0, Zo.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = xr + km.d) : (this.pressGuardExtends = Wr, this.pressGuardUntilMs = xr + (Wr ? km.d : Zr ? 500 : 250))
          }
        } else this.wasActive || this.resume(mr.root, xr);
        if (this.layerKind = mr.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), rr.wokeDevice && this.focusPointedStop(mr.root), this.validateFocus(mr, xr), xr < this.pressGuardUntilMs && this.pressGuardExtends && (rr.wasPressed((0, Xr.h)("menuConfirm")) || rr.wasPressed((0, Xr.h)("menuBack"))) && (this.pressGuardUntilMs = xr + km.d), xr >= this.pressGuardUntilMs && this.handleButtons(rr, mr)) return;
        const Zr = "hybrid" === lm();
        if (Zr && (rr => {
            const Wr = Bm();
            return Wr !== Lm && (Lm = Wr, Km.lock()), Km.update(rr, (0, Sr.h)().moveDeadzone)
          })(rr.leftStick)) return dr = this.getHandoff(), pm = Nm(dr), zm = Bm(), void nr.b.handOffHeldInput();
        var dr;
        this.handleDirections(rr, mr, xr, !Zr), this.handleScroll(rr, mr)
      }
      findOpenDropdown(rr) {
        const Wr = rr.root.querySelector(Tm);
        if (!Wr || !(0, Pr.s)(Wr)) return null;
        let or = this.dropdownLayers.get(Wr);
        return or || (this.dropdownLayerCounter++, or = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: rr.layer.kind,
          getRoot: () => Wr,
          close: () => {
            (0, Hr.k)(Wr)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Wr, or)), {
          layer: or,
          root: Wr,
          order: rr.order
        }
      }
      focusPointedStop(rr) {
        const Wr = (0, Er.b)(),
          or = Wr ? document.elementFromPoint(Wr.x, Wr.y) : null;
        if (!or || !rr.contains(or)) return;
        const mr = rx(or, rr, this.getEnabledCandidates(rr));
        mr && this.setFocus(mr, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(rr, Wr) {
        const or = this.beginLayer(rr, Wr),
          mr = Fm();
        return mr && Wx(mr, rr.root) ? (this.takeOver(rr.root, mr, this.enteredLayerAtMs), or) : (this.restoreLayerFocus(rr.root, or), or)
      }
      beginLayer(rr, Wr) {
        return this.layerKey = Wr, this.layerRoot = rr.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Wr)
      }
      restoreLayerFocus(rr, Wr) {
        const or = Wr && this.layerKey ? this.findRemembered(rr, this.layerKey) : null;
        this.restoredFromMemory = null !== or, this.setFocus(null !== or && void 0 !== or ? or : this.pickInitial(rr, {
          waitForContent: !0
        }))
      }
      continueLayer(rr, Wr) {
        this.layerKey = rr;
        const or = this.memory.enter(rr);
        this.restoreOnFocusLoss = or, this.movedInLayer && !or && this.rememberFocus(Wr)
      }
      resume(rr, Wr) {
        var or;
        const mr = Fm();
        mr && Wx(mr, rr) ? this.takeOver(rr, mr, Wr) : null !== (or = this.focused) && void 0 !== or && or.isConnected && Pm(null, this.focused, (0, Hr.C)(this.focused))
      }
      pickPreferred(rr) {
        var Wr;
        return null !== (Wr = this.layerKey ? this.findRemembered(rr, this.layerKey) : null) && void 0 !== Wr ? Wr : this.pickInitial(rr, {
          waitForContent: !0
        })
      }
      findRemembered(rr, Wr) {
        return this.memory.has(Wr) ? this.memory.recall(Wr, this.getEnabledCandidates(rr)) : null
      }
      getHandoff() {
        var rr, Wr, or;
        const mr = null !== (rr = this.focused) && void 0 !== rr && rr.isConnected ? this.focused : null,
          xr = null !== (Wr = this.layerRoot) && void 0 !== Wr && Wr.isConnected ? this.layerRoot : null;
        return {
          point: mr ? (0, Hr.C)(mr) : null !== (or = this.lastFocusedCentre) && void 0 !== or ? or : this.getLayerStartPoint(xr),
          element: mr,
          direction: null
        }
      }
      getLayerStartPoint(rr) {
        if (!rr) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Wr = this.pickInitial(rr, {
          includeDisabled: !0
        });
        return (0, Hr.C)(null !== Wr && void 0 !== Wr ? Wr : rr)
      }
      takeOver(rr, Wr, or) {
        const {
          element: mr,
          direction: xr,
          point: Vr
        } = Wr, Zr = mr instanceof HTMLElement && (0, Pr.w)(mr, rr) ? mr : null;
        if (!xr) {
          const Wr = this.focused;
          return Zr ? this.setFocus(Zr, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(rr, Vr), void(this.focused && this.focused === Wr && this.focused.isConnected && Pm(null, this.focused, (0, Hr.C)(this.focused)))
        }
        if (this.dpadRepeats.get(xr).update(!0, or), Zr) return this.setFocus(Zr, {
          scroll: !1,
          byUser: !0
        }), void this.move(rr, xr, or, !0);
        const dr = this.getEnabledCandidates(rr),
          Rr = dr.map(jm),
          gr = Ko(new DOMRect(Vr.x, Vr.y, 0, 0), Rr, xr),
          Xr = gr >= 0 ? gr : Co(Vr, Rr);
        this.setFocus(Xr >= 0 ? dr[Xr] : this.pickInitial(rr), {
          byUser: !0
        })
      }
      focusNearest(rr, Wr) {
        const or = this.getEnabledCandidates(rr),
          mr = Co(Wr, or.map(jm));
        this.setFocus(mr >= 0 ? or[mr] : this.pickInitial(rr), {
          byUser: !0
        })
      }
      pickDefault(rr) {
        let {
          includeDisabled: Wr = !1,
          exclude: or = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const mr = [...rr.querySelectorAll(um)].filter((mr => (null === or || void 0 === or || !or.has(mr)) && (Wr ? (0, Pr.y)(mr, rr) : (0, Pr.w)(mr, rr)))),
          xr = em(mr.map(Gm));
        return xr >= 0 ? mr[xr] : null
      }
      pickNewAreaStart(rr, Wr) {
        const or = [...rr.querySelectorAll(ym)].filter(Pr.s);
        for (const mr of [...(0, Pr.k)(rr), ...or]) {
          if (Wr.has(mr)) continue;
          const rr = this.getEnabledCandidates(mr),
            or = em(rr.map(Gm));
          if (or >= 0) return rr[or]
        }
        return null
      }
      pickInitial(rr) {
        let {
          includeDisabled: Wr = !1,
          waitForContent: or = !1,
          enteredAtMs: mr = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xr = this.pickDefault(rr, {
          includeDisabled: Wr
        });
        if (xr) return xr;
        const Vr = rr => Wr ? (0, Pr.h)(rr) : this.getEnabledCandidates(rr);
        let Zr = [];
        for (const Sr of (0, Pr.k)(rr))
          if (Zr = Vr(Sr), Zr.length > 0) break;
        if (0 === Zr.length) {
          if (or && performance.now() - mr < 1e4 && (0, Pr.p)(rr)) return null;
          Zr = Vr(rr)
        }
        const dr = Zr.map(jm),
          Rr = cr(null),
          gr = Zr.filter(((rr, Wr) => br(dr[Wr], Rr))),
          Xr = gr.length > 0 ? gr : Zr,
          nr = em(Xr.map(Gm));
        return nr >= 0 ? Xr[nr] : null
      }
      validateFocus(rr, Wr) {
        if (this.pendingFocus) {
          var or, mr;
          const xr = this.pendingFocus.find();
          if (xr && (0, Pr.w)(xr, rr.root)) return this.pendingFocus = null, void this.setFocus(xr, {
            byUser: !0
          });
          Wr > this.pendingFocus.untilMs && (null === (or = (mr = this.pendingFocus).holdWhile) || void 0 === or || !or.call(mr)) && (this.pendingFocus = null)
        }
        const xr = this.focused,
          Vr = !!xr && (0, Pr.w)(xr, rr.root);
        if (!(!Vr && xr && xr === this.lastActivated && Wr - this.lastActivatedAtMs < 5e3 && rr.root.contains(xr) && (0, Pr.s)(xr) && (0, Pr.x)(xr))) {
          if (!Vr && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Wr, void this.restoreLayerFocus(rr.root, !0);
          if ((!Vr || !this.movedInLayer && !this.scrolledInLayer) && !(Wr - this.lastRefocusCheckMs < (Vr ? 200 : 50)))
            if (this.lastRefocusCheckMs = Wr, Vr) {
              const or = Wr - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(rr.root) : null,
                mr = null !== or && void 0 !== or ? or : this.restoredFromMemory ? null : this.pickDefault(rr.root);
              mr && mr !== xr && this.setFocus(mr)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Wr = this.pendingFocus;
                return this.focusNearest(rr.root, this.lastFocusedCentre), void(this.pendingFocus = Wr)
              }
              this.setFocus(this.pickPreferred(rr.root))
            }
        }
      }
      handleButtons(rr, Wr) {
        if (rr.wasPressed((0, Xr.h)("menuToggleCursor"))) return Qm(this.getHandoff()), !0;
        if (rr.wasPressed((0, Xr.h)("menuBack"))) {
          const rr = (0, Hr.k)(Wr.root);
          return rr ? this.setFocus(rr, {
            byUser: !0
          }) : uo(this, Wr.root) || ((0, Hr.f)(Wr.root) ? this.returnToOpener(Wr.root) : this.backToStrip(Wr.root) || Em()), !0
        }
        const or = (0, Xr.h)("menuConfirm");
        var mr, xr;
        rr.wasPressed(or) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (mr = null === (xr = this.focused) || void 0 === xr ? void 0 : xr.getAttribute("data-pad-repeat")) && void 0 !== mr ? mr : null, this.confirmRepeated = rr.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (rr.wasReleased(or)) {
          const rr = this.confirmPressedOn;
          if (this.confirmPressedOn = null, rr && !this.confirmRepeated && rr === this.focused && rr.isConnected && !(0, Pr.x)(rr)) {
            const or = rr.matches("[data-pad-tab]") ? rr.closest(sm) : null;
            or ? this.enterTab(rr, or, Wr.root, performance.now()) : this.activate(rr)
          }
          return !0
        }
        return this.repeatConfirm(rr, or), Wm(this, rr, Wr)
      }
      repeatConfirm(rr, Wr) {
        const or = this.confirmPressedOn;
        or && null !== this.confirmRepeatKey && rr.isHeld(Wr) && (or === this.focused && or.isConnected && !(0, Pr.x)(or) && or.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? or.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(or)) : this.confirmRepeatKey = null)
      }
      backToStrip(rr) {
        const Wr = this.focused;
        if (!(0, Sr.h)().menuBackToCategories) return !1;
        const or = null !== Wr && void 0 !== Wr && Wr.isConnected ? this.tabStripNav.backToStrip(Wr, this.getEnabledCandidates(rr), rr) : null;
        return or && this.setFocus(or, {
          byUser: !0
        }), null !== or
      }
      returnToOpener(rr) {
        const Wr = this.lastActivatedKey;
        Wr && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var or;
          return null !== (or = this.getEnabledCandidates(rr).find((rr => (0, Hr.E)(rr) === Wr))) && void 0 !== or ? or : null
        })))
      }
      activate(rr) {
        var Wr;
        if ((0, hm.d)(rr) || (0, Hr.G)(rr)) return;
        this.lastActivatedKey = null !== (Wr = (0, Hr.E)(rr)) && void 0 !== Wr ? Wr : this.lastActivatedKey, this.lastActivated = rr, this.lastActivatedAtMs = performance.now(), this.rememberFocus(rr);
        const or = this.layerRoot;
        if (or) {
          const Wr = new Set(or.querySelectorAll(um)),
            mr = new Set(or.querySelectorAll(`[data-pad-initial-area], ${ym}`)),
            xr = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var xr;
            return (0, Pr.w)(rr, or) ? null : null !== (xr = this.pickDefault(or, {
              exclude: Wr
            })) && void 0 !== xr ? xr : this.pickNewAreaStart(or, mr)
          }), 5e3, (() => rr.isConnected && (0, Pr.x)(rr) && performance.now() - xr < 6e4))
        }(0, Hr.c)(rr), (0, Hr.h)(rr)
      }
      handleDirections(rr, Wr, or, mr) {
        const xr = ho(Wr.layer.kind) ? (0, Xr.h)("chat") : null;
        for (const dr of Br.C) {
          this.dpadRepeats.get(dr).update(rr.isHeld(dr), or) && (dr !== xr || rr.wasPressed(dr)) && this.move(Wr.root, dr, or, !0)
        }
        const Vr = mr ? (0, Br.l)(rr.leftStick, (0, Sr.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Zr = this.stickRepeat.update((0, Br.fb)(Vr), or);
        if (Zr && this.move(Wr.root, Zr, or, !0), this.retryMove && or >= this.retryMove.atMs) {
          const {
            direction: rr
          } = this.retryMove;
          this.retryMove = null, this.move(Wr.root, rr, or, !1)
        }
      }
      move(rr, Wr, or, mr) {
        var xr;
        let Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (xr = this.tabOpenWait) || void 0 === xr ? void 0 : xr.wait) && Wr === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Zr = this.focused;
        if (!Zr || !Zr.isConnected) {
          const Wr = this.pickInitial(rr);
          return void(Wr && this.setFocus(Wr, {
            byUser: !0
          }))
        }
        const dr = "Left" === Wr || "Right" === Wr,
          Rr = dr ? (0, hm.d)(Zr) : null;
        if (Rr) return void Rr.adjust("Left" === Wr ? -1 : 1);
        const gr = rr => null !== rr.closest("[data-pad-friends-column]"),
          Xr = gr(Zr),
          nr = jm(Zr),
          Sr = dr || Zr.closest(sm) ? null : (rr => {
            const Wr = new Map;
            return or => {
              const mr = or.closest(sm);
              if (!mr) return !1;
              let xr = Wr.get(mr);
              if (void 0 === xr) {
                const or = jm(mr);
                xr = po(rr, or) && (or.right <= rr.left || or.left >= rr.right), Wr.set(mr, xr)
              }
              return xr
            }
          })(nr),
          Er = null !== Zr.closest(Ym),
          Br = this.getEnabledCandidates(rr).filter((rr => rr !== Zr && (dr || gr(rr) === Xr) && !(null !== Sr && void 0 !== Sr && Sr(rr)) && (Er || !rr.closest(Ym)))),
          Nr = Br.map(jm),
          Ur = Ar(Zr, "y", rr),
          zr = cr(Ur);
        if (!Vr && !br(nr, zr)) {
          const rr = Br.filter(((rr, Wr) => br(Nr[Wr], zr)));
          if (rr.length > 0) {
            const Wr = {
              x: zr.left + zr.width / 2,
              y: zr.top + zr.height / 2
            };
            return void this.setFocus(rr[Co(Wr, rr.map(jm))], {
              byUser: !0
            })
          }
        }
        const Dr = dr ? ((rr, Wr, or) => {
            const mr = jm(rr),
              xr = rr.closest(sm),
              Vr = xr ? jm(xr) : null;
            return Wr.map(((Wr, Zr) => {
              const dr = or[Zr];
              if (dr.bottom > mr.top && dr.top < mr.bottom) return !0;
              const Rr = Wr.closest(sm);
              if (xr && Vr) return Rr !== xr && (null !== Rr || dr.bottom <= Vr.top || dr.top >= Vr.bottom);
              if (Rr) return !po(mr, jm(Rr));
              let gr = rr;
              for (let or = rr.parentElement; or && !or.contains(Wr); or = or.parentElement) gr = or;
              const Xr = jm(gr);
              return dr.right > Xr.left && dr.left < Xr.right
            }))
          })(Zr, Br, Nr) : void 0,
          pr = dr && !Zr.closest(sm) ? (rr => rr.map((rr => !rr.closest(bm))))(Br) : void 0,
          Kr = ((rr, Wr) => {
            const or = [];
            for (let xr = rr; xr; xr = xr.parentElement) or.push(xr);
            const mr = new Map;
            return or.forEach(((rr, Wr) => {
              mr.set(rr, or.length - 1 - Wr)
            })), Wr.map((rr => {
              for (let Wr = rr; Wr; Wr = Wr.parentElement) {
                const rr = mr.get(Wr);
                if (void 0 !== rr) return rr
              }
              return -1
            }))
          })(Zr, Br),
          Lr = dr ? "x" : "y",
          lr = Ar(Zr, Lr, rr);
        let Qr = Ko(nr, Nr, Wr, Kr, Dr, pr);
        if (Qr >= 0 && lr && !lr.contains(Br[Qr])) {
          const rr = Br.flatMap(((rr, Wr) => lr.contains(rr) ? [Wr] : [])),
            or = Wr => Wr && rr.map((rr => Wr[rr])),
            mr = Ko(nr, rr.map((rr => Nr[rr])), Wr, rr.map((rr => Kr[rr])), or(Dr), or(pr));
          Qr = mr >= 0 ? rr[mr] : Qr
        }
        if (Qr >= 0) return void this.moveTo(Zr, Br[Qr], Br, rr, Wr, Vr);
        if (!mr) return;
        const Fr = "Right" === Wr || "Down" === Wr ? 1 : -1;
        if (lr && kr(lr, Lr, Fr)) {
          const rr = "y" === Lr ? lr.clientHeight : lr.clientWidth;
          hr(lr, Lr, Fr * rr * .5), this.retryMove = {
            direction: Wr,
            atMs: or + 80
          }
        }
      }
      moveTo(rr, Wr, or, mr, xr, Vr) {
        const Zr = this.tabStripNav.findTabContent(rr, Wr, or);
        Zr && "true" !== rr.dataset.padSelected ? this.openTab(rr, Zr, mr, xr) : Vr && !Zr || this.setFocus(this.tabStripNav.redirect(rr, Wr, or, mr), {
          byUser: !0
        })
      }
      openTab(rr, Wr, or, mr) {
        const xr = Wr.parentElement;
        (0, Hr.c)(rr), this.focusWhenFound((() => "true" !== rr.dataset.padSelected ? null : Wr.isConnected ? this.tabStripNav.pickContentStart(Wr, this.getEnabledCandidates(or), or) : xr ? this.tabStripNav.pickReplacedContentStart(rr, xr, this.getEnabledCandidates(or), or) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: mr
        }
      }
      enterTab(rr, Wr, or, mr) {
        this.move(or, (rr => {
          const Wr = [...rr.querySelectorAll(Mm)].filter((Wr => Wr.closest(Im) === rr));
          if (Wr.length >= 2) {
            const rr = Wr[0].getBoundingClientRect(),
              or = Wr[1].getBoundingClientRect();
            return Math.abs(or.top - rr.top) > Math.abs(or.left - rr.left) ? "Right" : "Down"
          }
          const or = rr.getBoundingClientRect();
          return or.height > or.width ? "Right" : "Down"
        })(Wr), mr, !1, !0), this.focused !== rr || this.pendingFocus || this.activate(rr)
      }
      handleScroll(rr, Wr) {
        const or = (0, Br.l)(rr.rightStick, .2);
        if (0 === or.x && 0 === or.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const mr = rr.dtMs / 1e3;
        for (const Vr of ["x", "y"]) {
          var xr;
          const rr = or[Vr];
          if (0 === rr) continue;
          const Zr = null !== (xr = Ar(this.focused, Vr, Wr.root)) && void 0 !== xr ? xr : wr(Wr.root, Vr);
          if (!Zr) continue;
          const dr = Math.sign(rr) * rr * rr * 1500 * mr + this.scrollRemainder[Vr],
            Rr = Math.trunc(dr);
          this.scrollRemainder[Vr] = dr - Rr, 0 !== Rr && (hr(Zr, Vr, Rr), this.scrolledInLayer = !0)
        }
      }
    };
    var mx = or(10697);
    var xx = or(11242),
      Vx = or(11247);
    const Zx = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      dx = {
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
          ...Zx,
          minIntervalMs: 1e3
        },
        preview: {
          ...Zx,
          minIntervalMs: 0
        }
      };
    const Rx = new class {
        constructor(rr) {
          this.deps = rr, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = rr => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", rr))
          }
        }
        play(rr, Wr) {
          const or = dx[rr];
          if (!this.deps.isVibrationOn() || or.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const mr = this.lastPlayedMs[rr];
          if (void 0 !== mr && Wr - mr < or.minIntervalMs) return !1;
          const xr = this.deps.getActuator();
          if (!xr) return !1;
          this.lastPlayedMs[rr] = Wr;
          const {
            duration: Vr,
            strongMagnitude: Zr,
            weakMagnitude: dr
          } = or;
          try {
            xr.playEffect("dual-rumble", {
              duration: Vr,
              strongMagnitude: Zr,
              weakMagnitude: dr
            }).catch(this.logFailure)
          } catch (Rr) {
            this.logFailure(Rr)
          }
          return !0
        }
      }({
        getActuator: () => (rr => {
          const Wr = null === rr || void 0 === rr ? void 0 : rr.vibrationActuator;
          return "function" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.playEffect) ? Wr : null
        })(Zr.f.getActiveGamepad()),
        isVibrationOn: () => (0, Sr.h)().vibration,
        isPadInUse: Er.k
      }),
      gx = rr => {
        Rx.play(rr, performance.now())
      };
    var Xx = or(10705),
      nx = or(5303),
      Sx = or(742),
      Ex = or(37),
      Bx = or(1135);
    class Nx {
      constructor(rr) {
        this.deps = rr
      }
      check() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Wr = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Wr) return "skipped";
        const or = rr ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === or || this.deps.readReportedVisitId() === or ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(or), this.deps.Cn(Wr, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Ux = "controllerUsageReportedVisit";
    var zx = or(1604),
      Dx = or(2083),
      px = or(1725),
      Kx = or(1383);
    const Lx = rr => ({
        translationKey: `controller:${rr}`
      }),
      lx = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Lx("padButtonView"),
        Menu: Lx("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Lx("padButtonDpadUp"),
        Down: Lx("padButtonDpadDown"),
        Left: Lx("padButtonDpadLeft"),
        Right: Lx("padButtonDpadRight"),
        Home: Lx("padButtonHome"),
        LeftStick: Lx("padButtonLeftStick"),
        RightStick: Lx("padButtonRightStick")
      },
      Qx = {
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
          View: Lx("padButtonCreate"),
          Menu: Lx("padButtonOptions")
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
      Fx = (rr, Wr) => {
        var or;
        const mr = null !== (or = Qx[rr][Wr]) && void 0 !== or ? or : lx[Wr];
        return "string" === typeof mr ? mr : (0, xr.s)(Kx.h.get().getCurrentLanguageCode(), mr.translationKey)
      },
      ax = rr => {
        let {
          glyph: Wr,
          family: or,
          className: mr
        } = rr;
        const xr = (0, Er.D)(),
          Vr = null !== or && void 0 !== or ? or : xr,
          Zr = (0, Xx.d)(Vr, Wr);
        return (0, Ir.jsx)("span", {
          className: er()("ControllerGlyph", mr),
          role: "img",
          "aria-label": Fx(Vr, Wr),
          style: {
            "--pad-glyph-mask": `url(${Zr})`,
            "--pad-glyph-aspect": (0, Xx.c)(Vr, Wr)
          }
        })
      };
    var Cx = or(2286);
    const Ax = rr => {
      let {
        action: Wr
      } = rr;
      const {
        t: or
      } = (0, xr.v)();
      switch (Wr.kind) {
        case "reload":
          return (0, Ir.jsx)("span", {
            children: or("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ir.jsx)(Cx.d, {
            text: Wr.description ? [{
              icon: Wr.icon
            }, ` ${Wr.description}`] : [{
              icon: Wr.icon
            }]
          });
        case "touchButton":
          return (0, Ir.jsx)(Cx.d, {
            text: Wr.label
          })
      }
    };
    var fx = or(11253);
    const wx = rr => {
      let {
        hold: Wr
      } = rr;
      return (0, Ir.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Wr.holdMs}ms`
        },
        children: (0, Ir.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Wr.id)
    };
    var Ox = or(11272),
      kx = or(11277),
      hx = or(11284),
      cx = or(11270);
    const bx = () => {
        const {
          gameState: rr
        } = (0, Rr.s)(["gameState"]), Wr = (0, Er.A)(), [mr, xr] = (0, Gr.useState)(!1), [Vr, Zr] = (0, Gr.useState)(!1);
        return (0, Gr.useEffect)((() => {
          "inGame" === rr && xr(!0)
        }), [rr]), (0, Gr.useEffect)((() => {
          if (!mr) return;
          let rr = null,
            Wr = !1;
          return Promise.all([or.e(97), or.e(119), or.e(308), or.e(309), or.e(118), or.e(278), or.e(154)]).then((() => or(41903))).then((rr => rr.startWasmPadGameplay)).then((or => {
            Wr || (rr = or())
          })).catch((rr => {
            console.error("Pad gameplay failed to load", rr), Wr || Zr(!0)
          })), () => {
            var or;
            Wr = !0, null === (or = rr) || void 0 === or || or()
          }
        }), [mr]), (0, Gr.useEffect)((() => {
          Vr && Wr && (Zr(!1), zx.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((rr => {
            !0 === rr && (0, Dx.reloadBloxd)()
          })))
        }), [Vr, Wr]), (0, Ir.jsxs)(Ir.Fragment, {
          children: [(0, Ir.jsx)(Gx, {}), (0, Ir.jsx)(tx, {}), (0, Ir.jsx)(ex, {})]
        })
      },
      Gx = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Er.A)(), {
          gameState: or,
          isUiHidden: mr
        } = (0, Rr.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Vr
        } = (0, Sr.n)(), Zr = (0, fx.h)(), dr = (0, fx.j)(), [gr, nr] = (0, Gr.useState)(hx.b);
        return (0, px.e)(cx.q, nr), !Wr || Vr || mr || "inGame" !== or || !Zr && !gr ? null : (0, Ir.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Zr && (0, Ir.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ir.jsx)(ax, {
              glyph: (0, Xr.h)("actionButton")
            }), (0, Ir.jsx)(Ax, {
              action: Zr
            }), dr && (0, Ir.jsx)("span", {
              className: "PadActionHintMore",
              children: rr("controller:gameplayActionWheelHint")
            })]
          }), gr && (0, Ir.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ir.jsx)(ax, {
              glyph: (0, Xr.h)("pickBlock")
            }), (0, Ir.jsx)("span", {
              children: rr("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      tx = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Er.A)(), {
          gameState: or,
          isUiHidden: mr
        } = (0, Rr.s)(["gameState", "isUiHidden"]), [Vr, Zr] = (0, Gr.useState)(Ox.d);
        return (0, px.e)(cx.n, Zr), Wr && !mr && "inGame" === or && Vr ? (0, Ir.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ir.jsx)("span", {
            children: rr("controller:gameplayDropStack")
          }), (0, Ir.jsx)(wx, {
            hold: Vr
          })]
        }) : null
      },
      ex = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Er.A)(), {
          gameState: or,
          isUiHidden: mr
        } = (0, Rr.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Vr
        } = (0, Sr.n)(), [Zr, dr] = (0, Gr.useState)(kx.b);
        return (0, px.e)(cx.k, dr), Wr && !mr && "inGame" === or && Zr ? (0, Ir.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Vr && (0, Ir.jsx)(ax, {
            glyph: (0, Xr.h)("attack")
          }), (0, Ir.jsx)("span", {
            children: rr("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ix = or(11290),
      vx = or(2347),
      Mx = or(3951),
      Jx = or(10684);
    const qx = rr => rr && !(0, Ix.c)(vx.c.get("shopInfo")),
      Hx = () => {
        const rr = "inGame" === (0, Rr.s)(["gameState"]).gameState;
        return (0, Mx.k)("shopInfo", (() => {
          (0, Jx.h)(qx(rr))
        })), (0, Gr.useEffect)((() => {
          (0, Jx.h)(qx(rr))
        }), [rr]), null
      },
      ux = () => {
        const {
          t: rr
        } = (0, xr.v)(), {
          hideButtonHints: Wr
        } = (0, Sr.n)();
        (0, Er.D)();
        const or = (0, eW.k)();
        return (0, Gr.useEffect)((() => (() => {
          const rr = nr.b.register({
              name: "inventory",
              isActive: xo.isActive,
              onFrame: xo.onFrame,
              onDeactivate: xo.onDeactivate,
              wakePressActs: xo.wakePressActs
            }),
            Wr = rr => {
              xo.noteRealPointer(rr), xo.shouldBlockRealPointer(rr) && rr.stopPropagation()
            };
          for (const Zr of Vo) window.addEventListener(Zr, Wr, !0);
          const or = (0, ir.k)((() => {
              "inventory" !== nr.b.getActiveConsumerName() && xo.forgetSurface()
            })),
            mr = rr => {
              const Wr = rr.target;
              (0, Er.k)() && (0, Yr.i)(Wr) && Wr.closest(LW) && (0, ir.i)() && (0, ir.p)(Wr)
            };
          document.addEventListener("focusout", mr, !0);
          const {
            invalidate: xr,
            onScroll: Vr
          } = xo.targets;
          return document.addEventListener("scroll", Vr, !0), window.addEventListener("resize", xr), () => {
            rr(), or();
            for (const rr of Vo) window.removeEventListener(rr, Wr, !0);
            document.removeEventListener("scroll", Vr, !0), document.removeEventListener("focusout", mr, !0), window.removeEventListener("resize", xr), xo.targets.disconnect()
          }
        })()), []), (0, Ir.jsxs)(Ir.Fragment, {
          children: [(0, Ir.jsx)(qr, {
            placer: xo.ring,
            className: "InventorySlotCursorRing"
          }), or.showing && !Wr && (0, Ir.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: yr(or).map((Wr => {
              let {
                actions: mr,
                labelKey: xr
              } = Wr;
              return (0, Ir.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [mr.map((rr => (0, Ir.jsx)(ax, {
                  glyph: (0, Xr.h)(rr)
                }, rr))), (0, Ir.jsx)("span", {
                  children: rr(`controller:${xr}`)
                }), "inventoryDrop" === xr && or.dropStackHold && (0, Ir.jsx)(wx, {
                  hold: or.dropStackHold
                })]
              }, xr)
            }))
          })]
        })
      },
      Tx = [{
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
      Yx = rr => Array.from(rr).map((rr => ({
        type: "char",
        char: rr,
        width: 1
      }))),
      sx = function(rr) {
        return {
          type: "command",
          command: rr,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      yx = [sx("page", 2), sx("otherPage"), sx("caretLeft"), sx("space", 3), sx("caretRight"), sx("close", 1.5), sx("submit", 1.5)],
      ix = [sx("page", 2), sx("otherPage"), sx("caretLeft"), sx("space", 2), sx("caretRight"), sx("newline"), sx("close", 1.5), sx("submit", 1.5)],
      Px = [
        [...Yx("1234567890"), sx("backspace")], Yx("qwertyuiop/"), Yx("asdfghjkl'?"), [sx("shift", 2), ...Yx("zxcvbnm,.")]
      ],
      jx = [
        [...Yx("1234567890"), sx("backspace")], Yx("!@#$%^&*()/"), Yx('-_=+[]{};:"'), Yx("~`|\\<>'\u20ac\xa3,.")
      ],
      rV = {
        letters: Px,
        accents: [
          [...Yx("1234567890"), sx("backspace")], Yx("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Yx("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [sx("shift", 2), ...Yx("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: jx
      },
      WV = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      oV = (rr, Wr) => "letters" === rr ? Wr ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === rr ? "symbols" : "accents"
      },
      mV = function(rr, Wr) {
        const or = ((rr, Wr) => [...rV[rr], Wr ? ix : yx])(rr, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Wr) return or;
        const mr = Math.min(2, xV(or[0]) / Wr);
        return [Array.from({
          length: Wr
        }, ((rr, Wr) => ({
          type: "phrase",
          phraseIndex: Wr,
          width: mr
        }))), ...or]
      },
      xV = rr => rr.reduce(((rr, Wr) => rr + Wr.width), 0),
      VV = rr => Math.max(...rr.map(xV)),
      ZV = (rr, Wr) => {
        const or = rr[Wr.row];
        let mr = (VV(rr) - xV(or)) / 2;
        for (let xr = 0; xr < Wr.col; xr++) mr += or[xr].width;
        return mr + or[Wr.col].width / 2
      },
      dV = (rr, Wr, or) => {
        let mr = 0,
          xr = 1 / 0;
        for (let Vr = 0; Vr < rr[Wr].length; Vr++) {
          const Zr = Math.abs(ZV(rr, {
            row: Wr,
            col: Vr
          }) - or);
          Zr < xr - 1e-9 && (mr = Vr, xr = Zr)
        }
        return mr
      },
      RV = (rr, Wr) => {
        const or = Math.max(0, Math.min(rr.length - 1, Wr.row));
        return {
          row: or,
          col: Math.max(0, Math.min(rr[or].length - 1, Wr.col))
        }
      },
      gV = (rr, Wr, or) => "once" === rr && Wr - or <= 400 ? "caps" : "off" === rr ? "once" : "off",
      XV = (rr, Wr) => "once" === rr && (rr => rr.toLowerCase() !== rr.toUpperCase())(Wr) ? "off" : rr,
      nV = (rr, Wr, or) => {
        if ("symbols" === Wr || "off" === or) return rr;
        const mr = rr.toUpperCase();
        return 1 === mr.length ? mr : rr
      };
    var SV = or(11166),
      EV = or(11300);
    const BV = {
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
      NV = ["jX", "nameTag"],
      UV = rr => {
        const Wr = rr.target instanceof HTMLTextAreaElement && !NV.includes(rr.kind);
        return mV(rr.page, "chat" === rr.kind ? EV.f.length : 0, Wr)
      },
      zV = rr => {
        const Wr = rr.getBoundingClientRect(),
          or = window.innerHeight,
          mr = Wr.top + Wr.height / 2 < or / 2 ? "bottom" : "top",
          xr = "bottom" === mr ? or - Wr.bottom - 6 : Wr.top - 6;
        return {
          placement: mr,
          maxHeightPx: Math.min(.46 * or, Math.max(.3 * or, xr))
        }
      },
      DV = rr => {
        (0, wo.h)(rr) ? (0, wo.b)().close(): (ox.noteChosenStop(rr), rr.blur())
      };
    class pV {
      constructor(rr) {
        this.host = rr, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(rr, Wr) {
        this.phraseTexts = rr, this.phrasesFill = Wr
      }
      pressKey(rr) {
        const Wr = this.host.getState(),
          or = UV(Wr),
          mr = or[rr.row][rr.col];
        this.host.setState({
          ...Wr,
          focus: rr,
          preferredX: ZV(or, rr)
        }), "char" === mr.type ? this.typeChar(mr.char) : "command" === mr.type ? this.runCommand(mr.command) : this.sendPhrase(mr.phraseIndex)
      }
      runCommand(rr) {
        const Wr = this.host.getState();
        switch (rr) {
          case "backspace":
            (0, Yr.d)(Wr.target);
            break;
          case "space":
            (0, Yr.h)(Wr.target, " ");
            break;
          case "newline":
            (0, Yr.h)(Wr.target, "\n");
            break;
          case "caretLeft":
            (0, Yr.j)(Wr.target, -1);
            break;
          case "caretRight":
            (0, Yr.j)(Wr.target, 1);
            break;
          case "shift": {
            const rr = performance.now();
            this.host.setState({
              ...Wr,
              shift: gV(Wr.shift, rr, this.lastShiftPressMs)
            }), this.lastShiftPressMs = rr;
            break
          }
          case "page":
          case "otherPage": {
            const or = oV(Wr.page, Wr.accentsFirst)[rr];
            this.host.setState({
              ...Wr,
              page: or,
              focus: RV(UV({
                ...Wr,
                page: or
              }), Wr.focus)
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
            (0, wo.h)(Wr.target) && (0, wo.b)().selectNextChannel()
        }
      }
      submit() {
        var rr, Wr;
        const {
          target: or
        } = this.host.getState();
        this.host.hide(), (0, wo.h)(or) ? (0, wo.b)().submit() : (ox.noteChosenStop(or), null === (rr = (Wr = (0, wo.d)(or)).submit) || void 0 === rr || rr.call(Wr), document.activeElement === or && or.blur())
      }
      close() {
        const {
          target: rr
        } = this.host.getState();
        this.host.hide(), DV(rr)
      }
      typeChar(rr) {
        const {
          target: Wr,
          page: or,
          shift: mr
        } = this.host.getState();
        (0, Yr.h)(Wr, nV(rr, or, mr)), this.host.setState({
          ...this.host.getState(),
          shift: XV(mr, rr)
        })
      }
      sendPhrase(rr) {
        if (this.phrasesFill) {
          const {
            target: Wr
          } = this.host.getState(), or = this.phraseTexts[rr];
          or && (Wr.setSelectionRange(0, Wr.value.length), (0, Yr.h)(Wr, or))
        } else EV.i.claim(performance.now()) && (this.host.hide(), (0, wo.b)().sendLine(this.phraseTexts[rr]))
      }
    }
    var KV = or(11188);
    const LV = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      lV = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class QV {
      constructor(rr, Wr) {
        this.host = rr, this.editor = Wr, this.lastDirection = null, this.navRepeat = new Br.c((0, Nr.c)(LV)), this.commandRepeats = new Map(Tx.filter((rr => {
          let {
            repeats: Wr
          } = rr;
          return Wr
        })).map((rr => {
          let {
            command: Wr
          } = rr;
          return [Wr, (0, Nr.c)(lV)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const rr of this.commandRepeats.values()) rr.reset()
      }
      onVisibleFrame(rr) {
        const Wr = performance.now();
        for (const {
            command: xr,
            action: Vr
          }
          of Tx) {
          const or = (0, Xr.h)(Vr),
            mr = this.commandRepeats.get(xr);
          if ((mr ? mr.update(rr.isHeld(or), Wr) : rr.wasPressed(or)) && (this.editor.runCommand(xr), !this.host.getState().visible)) return
        }
        if (rr.wasPressed((0, Xr.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const or = this.readNavDirection(rr);
        this.lastDirection = or;
        const mr = this.navRepeat.update(or, Wr);
        mr && this.navigate(mr)
      }
      onHiddenFrame(rr, Wr) {
        var or;
        if (rr.wasPressed((0, Xr.h)("keyboardClose"))) return void DV(Wr);
        const mr = (0, Xr.h)("keyboardType");
        if (rr.wasPressed(mr)) return nr.b.consumeButton(mr), void this.host.open(Wr);
        const xr = this.readNavDirection(rr),
          Vr = null !== xr && xr !== this.lastDirection;
        if (this.lastDirection = xr, !Vr || (0, wo.h)(Wr)) return;
        const Zr = (null === (or = Sm()) || void 0 === or ? void 0 : or.root.contains(Wr)) || null !== Wr.closest(".EntireInventoryWrapper");
        DV(Wr), Zr && nr.b.handOffHeldInput()
      }
      navigate(rr) {
        const Wr = this.host.getState();
        if ("Up" === rr && 0 === Wr.focus.row && "chat" === Wr.kind) return (0, wo.b)().stepHistory(), void this.host.setState({
          ...Wr
        });
        const or = ((rr, Wr, or, mr) => {
          if ("Left" === or || "Right" === or) {
            const mr = rr[Wr.row].length,
              xr = (Wr.col + ("Right" === or ? 1 : -1) + mr) % mr,
              Vr = {
                row: Wr.row,
                col: xr
              };
            return {
              pos: Vr,
              preferredX: ZV(rr, Vr)
            }
          }
          const xr = (Wr.row + ("Down" === or ? 1 : -1) + rr.length) % rr.length;
          return {
            pos: {
              row: xr,
              col: dV(rr, xr, mr)
            },
            preferredX: mr
          }
        })(UV(Wr), Wr.focus, rr, Wr.preferredX);
        this.host.setState({
          ...Wr,
          focus: or.pos,
          preferredX: or.preferredX
        })
      }
      readNavDirection(rr) {
        for (const Wr of Br.C)
          if (rr.isHeld(Wr)) return Wr;
        return (0, Br.fb)((0, Br.l)(rr.leftStick, (0, Sr.h)().moveDeadzone))
      }
    }
    const FV = ["Up", "Down", "Left", "Right"],
      aV = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const CV = new class {
      constructor() {
        this.state = BV, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new pV(this), this.padInput = new QV(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(rr) {
        const Wr = rr.visible !== this.state.visible;
        this.state = rr;
        for (const or of this.listeners) or();
        Wr && gr.l.Un(KV.b, rr.visible)
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      install() {
        const rr = nr.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Yr.i)(document.activeElement),
            onFrame: rr => {
              this.onFrame(rr)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: rr => FV.includes(rr) || !this.state.visible && rr === (0, Xr.h)("keyboardType")
          }),
          Wr = rr => {
            const Wr = rr.target;
            (0, Yr.i)(Wr) && (Wr === this.pendingChatInput || (0, Er.k)() ? this.open(Wr) : this.state.visible && Wr !== this.state.target && (this.ownedField = null, this.hide()))
          },
          or = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          mr = rr => {
            rr.isTrusted && this.state.visible && (rr => !rr.repeat && !aV.has(rr.key) && !(0, SV.d)(rr.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(rr.key))(rr) && this.hide()
          },
          xr = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...zV(this.state.target)
            })
          };
        document.addEventListener("focusin", Wr, !0), document.addEventListener("focusout", or, !0), window.addEventListener("keydown", mr, !0), window.addEventListener("resize", xr);
        const Vr = gr.l.subscribe(cx.b, (() => {
            this.openChat()
          })),
          Zr = gr.l.subscribe(KV.f, (rr => {
            this.openForField(rr)
          }));
        return () => {
          rr(), document.removeEventListener("focusin", Wr, !0), document.removeEventListener("focusout", or, !0), window.removeEventListener("keydown", mr, !0), window.removeEventListener("resize", xr), gr.l.unsubscribe(Vr), gr.l.unsubscribe(Zr), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const rr = (0, wo.b)();
        rr ? document.activeElement !== rr.input ? (this.clearPendingChat(), this.pendingChatInput = rr.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), rr.open()) : this.open(rr.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(rr) {
        (0, Yr.i)(rr) ? (document.activeElement !== rr && rr.focus(), document.activeElement === rr && this.open(rr)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", rr)
      }
      open(rr) {
        var Wr;
        if (this.clearPendingChat(), this.ownedField = rr, this.state.visible && this.state.target === rr) return;
        this.restoreInputMode(), (0, Yr.k)(rr), this.savedInputMode = rr.getAttribute("inputmode"), rr.setAttribute("inputmode", "none");
        const or = {
          ...BV,
          visible: !0,
          target: rr,
          kind: (0, wo.h)(rr) ? "chat" : null !== (Wr = (0, wo.d)(rr).kind) && void 0 !== Wr ? Wr : null,
          accentsFirst: (mr = Kx.h.get().getCurrentLanguageCode(), WV.has(mr)),
          ...zV(rr)
        };
        var mr;
        const xr = UV(or),
          Vr = ((rr, Wr) => {
            for (let or = 0; or < rr.length; or++) {
              const mr = rr[or].findIndex((rr => "char" === rr.type && rr.char === Wr));
              if (-1 !== mr) return {
                row: or,
                col: mr
              }
            }
            return null
          })(xr, "q");
        this.padInput.reset(), this.setState({
          ...or,
          focus: Vr,
          preferredX: ZV(xr, Vr)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(BV))
      }
      onFrame(rr) {
        if (this.releaseLostField()) return;
        const Wr = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(rr) : (0, Yr.i)(Wr) && this.padInput.onHiddenFrame(rr, Wr)
      }
      releaseLostField() {
        const rr = this.ownedField;
        return !(null === rr || rr.isConnected && document.activeElement === rr) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: rr
        } = this.state;
        rr && (null === this.savedInputMode ? rr.removeAttribute("inputmode") : rr.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var AV = or(11305),
      fV = or(5086);
    const wV = new Map(Tx.map((rr => {
        let {
          command: Wr,
          action: or
        } = rr;
        return [Wr, or]
      }))),
      OV = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      kV = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        jX: "controller:keyboardTargetBookTitle"
      },
      hV = rr => {
        const Wr = (() => {
          const [, rr] = (0, Gr.useReducer)((rr => rr + 1), 0);
          return rr
        })();
        (0, Gr.useEffect)((() => {
          if (!rr) return;
          const or = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const xr of or) rr.addEventListener(xr, Wr);
          document.addEventListener("selectionchange", Wr);
          const mr = new MutationObserver(Wr);
          return mr.observe(rr, {
            attributeFilter: ["placeholder"]
          }), () => {
            mr.disconnect();
            for (const mr of or) rr.removeEventListener(mr, Wr);
            document.removeEventListener("selectionchange", Wr)
          }
        }), [rr, Wr])
      },
      cV = rr => {
        rr.preventDefault()
      },
      bV = rr => {
        "mouse" !== rr.pointerType && rr.preventDefault()
      },
      GV = () => {
        var rr;
        const {
          t: Wr
        } = (0, xr.v)(), or = (() => {
          const [rr, Wr] = (0, Gr.useState)(CV.getState());
          return (0, Gr.useEffect)((() => CV.subscribe((() => {
            Wr(CV.getState())
          }))), []), rr
        })(), mr = (0, Er.A)(), Vr = (0, Gr.useRef)(null);
        (0, Sr.n)(), (0, Er.D)(), (0, Gr.useEffect)((() => {
          const rr = CV.install(),
            Wr = null;
          return () => {
            rr(), null === Wr || void 0 === Wr || Wr()
          }
        }), []);
        const Zr = (0, AV.q)(),
          dr = or.visible && "chat" === or.kind ? or.target : null;
        hV(dr);
        const Rr = null !== (rr = null === dr || void 0 === dr ? void 0 : dr.value) && void 0 !== rr ? rr : "",
          gr = (0, EV.c)(Rr, Rr.startsWith("/") ? (0, fV.d)() : [], EV.f.length),
          nr = Rr.startsWith("/"),
          Br = nr ? EV.f.map(((rr, Wr) => {
            var or;
            return null !== (or = gr[Wr]) && void 0 !== or ? or : ""
          })) : Zr;
        if ((0, Gr.useEffect)((() => {
            CV.editor.setPhraseRow(Br, nr)
          })), (0, Gr.useEffect)((() => {
            const rr = Vr.current;
            if (rr) return rr.addEventListener("touchstart", cV, {
              passive: !1
            }), () => {
              rr.removeEventListener("touchstart", cV)
            }
          }), [or.visible]), !or.visible) return null;
        const Nr = UV(or),
          Ur = VV(Nr),
          zr = rr => "char" === rr.type ? nV(rr.char, or.page, or.shift) : "phrase" === rr.type ? Br[rr.phraseIndex] : (rr => {
            switch (rr) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === or.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return OV[oV(or.page, or.accentsFirst)[rr]];
              case "space":
                return Wr("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Wr("chat" === or.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(rr.command),
          Dr = rr => {
            CV.editor.pressKey(rr)
          };
        return (0, Ir.jsxs)("div", {
          ref: Vr,
          className: er()(wo.l, "top" === or.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: or.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Nr.length,
            "--pad-keyboard-height": `${or.maxHeightPx}px`
          },
          onPointerDown: bV,
          onMouseDown: cV,
          children: [(0, Ir.jsx)(tV, {
            target: or.target,
            label: or.kind ? Wr(kV[or.kind]) : or.target.placeholder || Wr("controller:keyboardTargetText")
          }), (0, Ir.jsx)("div", {
            className: "PadKeyboardRows",
            children: Nr.map(((rr, Wr) => (0, Ir.jsx)("div", {
              className: er()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === rr[0].type
              }),
              children: rr.map(((rr, xr) => {
                const Vr = mr && or.focus.row === Wr && or.focus.col === xr,
                  Zr = "command" === rr.type ? wV.get(rr.command) : void 0;
                return (0, Ir.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: rr.width / Ur * 100 + "%"
                  },
                  children: (0, Ir.jsxs)("div", {
                    className: er()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Vr,
                      PadKeyboardKeyCommand: "command" === rr.type,
                      PadKeyboardKeyPhrase: "phrase" === rr.type,
                      PadKeyboardKeyActive: "command" === rr.type && "shift" === rr.command && "off" !== or.shift,
                      PadKeyboardKeySubmit: "command" === rr.type && "submit" === rr.command
                    }),
                    role: "button",
                    onClick: () => {
                      Dr({
                        row: Wr,
                        col: xr
                      })
                    },
                    onTouchEnd: rr => {
                      var or, mr;
                      rr.preventDefault(), or = rr.changedTouches[0], mr = rr.currentTarget.getBoundingClientRect(), or && or.clientX >= mr.left && or.clientX <= mr.right && or.clientY >= mr.top && or.clientY <= mr.bottom && Dr({
                        row: Wr,
                        col: xr
                      })
                    },
                    children: [(0, Ir.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: zr(rr)
                    }), mr && Zr && (0, Ir.jsx)(ax, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Xr.h)(Zr)
                    })]
                  })
                }, xr)
              }))
            }, Wr)))
          })]
        })
      },
      tV = rr => {
        let {
          target: Wr,
          label: or
        } = rr;
        hV(Wr);
        const mr = (0, Gr.useRef)(null),
          xr = (0, Gr.useRef)(null),
          Vr = Wr instanceof HTMLTextAreaElement;
        (0, Gr.useLayoutEffect)((() => {
          const rr = mr.current,
            Wr = xr.current;
          Vr ? rr.scrollTop = Wr.offsetTop - rr.clientHeight / 2 : rr.scrollLeft = Wr.offsetLeft - rr.clientWidth / 2
        }));
        const {
          value: Zr,
          start: dr,
          end: Rr
        } = (0, Yr.l)(Wr), gr = "password" === Wr.type ? "\u2022".repeat(Zr.length) : Zr;
        return (0, Ir.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, Ir.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: or
          }), (0, Ir.jsxs)("div", {
            ref: mr,
            className: er()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Vr
            }),
            children: [(0, Ir.jsx)("span", {
              children: gr.slice(0, dr)
            }), (0, Ir.jsx)("span", {
              ref: xr,
              className: "PadKeyboardCaret"
            }), dr !== Rr && (0, Ir.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: gr.slice(dr, Rr)
            }), (0, Ir.jsx)("span", {
              children: gr.slice(Rr)
            }), 0 === gr.length && Wr.placeholder && Wr.placeholder !== or && (0, Ir.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Wr.placeholder
            })]
          })]
        })
      };
    var eV = or(1667),
      IV = or(5739);
    const vV = function() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return Wr.map(Xr.h)
      },
      MV = (rr, Wr) => {
        const or = To(rr);
        return or ? [{
          glyphs: [or],
          labelKey: Wr
        }] : []
      },
      JV = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      qV = "--pad-hint-bar-clearance",
      HV = "[data-pad-hint-bar-avoid]",
      uV = rr => {
        const Wr = [];
        for (const or of rr)(0, Pr.s)(or) && Wr.push(or.getBoundingClientRect());
        return Wr
      },
      TV = rr => {
        if (!rr) return null;
        const Wr = Sm(),
          or = Wr ? uV(((rr, Wr) => {
            const or = rr.closest(HV);
            return or ? [or] : ("popup" === Wr ? document : rr).querySelectorAll(HV)
          })(Wr.root, Wr.layer.kind)) : [],
          mr = !Wr || Wr.root.hasAttribute("data-pad-shows-hud");
        if (((0, IV.k)(null === Wr || void 0 === Wr ? void 0 : Wr.layer.kind, (0, IV.m)()) || mr) && or.push(...uV(document.querySelectorAll(JV.join(",")))), 0 === or.length) return null;
        const {
          width: xr,
          height: Vr
        } = rr.getBoundingClientRect(), Zr = window.innerHeight - 8, dr = (0, IV.p)(Zr, {
          width: xr,
          height: Vr
        }, window.innerWidth / 2, or, 8);
        return dr === Zr ? null : Math.round(window.innerHeight - dr)
      },
      YV = rr => {
        const Wr = document.documentElement.style,
          or = rr ? `${Math.round(window.innerHeight-rr.getBoundingClientRect().top)}px` : "";
        Wr.getPropertyValue(qV) !== or && (or ? Wr.setProperty(qV, or) : Wr.removeProperty(qV))
      },
      sV = () => {
        const {
          t: rr
        } = (0, xr.v)(), {
          hideButtonHints: Wr
        } = (0, Sr.n)(), or = (0, Er.A)(), [mr, Vr] = (0, Gr.useState)(!1), [Zr, gr] = (0, Gr.useState)([]), [Nr, Ur] = (0, Gr.useState)(null), zr = (0, Gr.useRef)(null), Dr = (0, Gr.useRef)(null);
        (0, px.e)(KV.b, (rr => {
          Vr(rr)
        })), (0, px.e)(IV.n, (() => {
          var rr;
          null === (rr = Dr.current) || void 0 === rr || rr.call(Dr)
        }));
        const pr = or && !Wr && !mr;
        return (0, Gr.useEffect)((() => {
          if (!pr) return;
          let rr = null;
          const Wr = () => {
            const Wr = (() => {
                var rr;
                const Wr = nr.b.getActiveConsumerName(),
                  or = (0, IV.g)();
                if (or) {
                  const rr = (0, Xr.h)(or),
                    Wr = "emoteWheel" === or && "wheel" === (0, Sr.h)().emoteButton || !(0, Br.G)(nr.b.getLastFrame().values, rr) ? {
                      glyphs: vV("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [rr],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Xr.w)(rr)],
                    labelKey: "controller:wheelChoose"
                  }, Wr, {
                    glyphs: vV("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const mr = Sm();
                if (!mr || "focus" !== Wr && "cursor" !== Wr) return (0, IV.c)(Xr.h);
                const xr = [],
                  Vr = {
                    glyphs: vV("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Zr = (0, Hr.y)(mr.root),
                  dr = Zr ? !(0, Pr.x)(Zr) : Boolean(mr.layer.close),
                  gr = !Zr && mr.layer.closeLabelKey ? mr.layer.closeLabelKey : Vr.labelKey,
                  Er = dr ? [{
                    ...Vr,
                    labelKey: gr
                  }] : [],
                  Nr = ho(mr.layer.kind) ? [{
                    glyphs: vV("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Wr) return xr.push({
                  glyphs: vV("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), xr.push({
                  glyphs: vV("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), xr.push(...Er), xr.push(...Nr), xr.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Am() && xr.push({
                  glyphs: vV("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), xr;
                const Ur = ox.getFocused();
                Ur && (0, hm.d)(Ur) ? xr.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Ur && (0, Hr.G)(Ur) ? xr.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : xr.push({
                  glyphs: vV("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const zr = Ur ? null === (rr = Eo(Ur)) || void 0 === rr ? void 0 : rr.dataset.padSecondary : void 0;
                zr && xr.push({
                  glyphs: vV("menuSecondary"),
                  labelKey: zr
                }), xr.push(...null !== Ur && void 0 !== Ur && Ur.closest("[data-pad-friends-column]") ? [Vr] : Er), xr.push(...Nr);
                const Dr = "home" === mr.layer.kind;
                yo(mr.root) || !eo(mr.root) && !io(mr) ? Dr && xr.push({
                  glyphs: vV("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : xr.push({
                  glyphs: vV("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), Dr && (xr.push(...MV("inventory", "controller:menusFriends")), zr || xr.push({
                  glyphs: vV("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), xr.push(...MV("pause", "controller:menusSettings")), xr.push(...MV("leaderboard", "controller:menusNotifications")));
                const pr = Rr.d.get("openEverythingMenuName");
                return "inGame" === Rr.d.get("gameState") && "popup" !== mr.layer.kind && null !== pr && ((0, go.k)(pr) ? xr.push(...MV("leaderboard", "controller:menusClose")) : pr !== Ro.o.LOBBY_LEADERBOARD && xr.push(...MV("leaderboard", "controller:menusLobby"))), xr.push({
                  glyphs: vV("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), xr
              })(),
              or = TV(zr.current),
              mr = ((rr, Wr) => `${rr.map((rr=>`${rr.glyphs.join("+")}:${rr.labelKey}`)).join("|")}@${Wr}`)(Wr, or);
            mr !== rr && (rr = mr, (0, dr.unstable_batchedUpdates)((() => {
              gr(Wr), Ur(or)
            }))), YV(zr.current)
          };
          Wr(), Dr.current = Wr;
          const or = requestAnimationFrame(Wr),
            mr = setInterval(Wr, 150);
          return () => {
            Dr.current = null, cancelAnimationFrame(or), clearInterval(mr), YV(null)
          }
        }), [pr]), (0, Gr.useLayoutEffect)((() => {
          if (!pr) return;
          if (0 === Zr.length) return void YV(null);
          const rr = TV(zr.current);
          rr === Nr ? YV(zr.current) : Ur(rr)
        }), [pr, Zr, Nr]), pr && 0 !== Zr.length ? (0, Ir.jsx)("div", {
          ref: zr,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Nr ? void 0 : {
            bottom: Nr
          },
          "aria-hidden": !0,
          children: Zr.map((Wr => (0, Ir.jsxs)("div", {
            className: "PadButtonHint",
            children: [Wr.glyphs.map((rr => (0, Ir.jsx)(ax, {
              glyph: rr,
              className: "PadButtonHintGlyph"
            }, rr))), (0, Ir.jsx)("span", {
              children: rr(Wr.labelKey)
            })]
          }, Wr.labelKey)))
        }) : null
      };
    var yV = or(2088);
    const iV = [Pr.d, "label", "[data-pad-slider]"].join(","),
      PV = "data-pad-cursor-probe",
      jV = rr => {
        var Wr;
        const or = (rr => {
          const Wr = [];
          for (let mr = rr; mr && mr !== document.body && mr !== document.documentElement && (Wr.push(mr), !(Wr.length > 8)); mr = mr.parentElement);
          const or = document.documentElement.classList.contains(Er.t) ? Wr[Wr.length - 1] : void 0;
          null === or || void 0 === or || or.setAttribute(PV, "");
          try {
            return Wr.map((rr => ({
              element: rr,
              cursor: getComputedStyle(rr).cursor
            })))
          } finally {
            null === or || void 0 === or || or.removeAttribute(PV)
          }
        })(rr);
        if ("pointer" !== (null === (Wr = or[0]) || void 0 === Wr ? void 0 : Wr.cursor)) return null;
        let mr = 0;
        for (; mr + 1 < or.length && "pointer" === or[mr + 1].cursor;) mr++;
        return or[mr].element
      },
      rZ = (rr, Wr, or, mr) => {
        const xr = mr.root.contains(rr) ? mr.root : null;
        for (let Vr = rr; Vr && Vr !== document.body && Vr !== document.documentElement; Vr = Vr.parentElement) {
          if (Vr instanceof HTMLElement && Cr(Vr, Wr) && kr(Vr, Wr, or)) return Vr;
          if (Vr === xr) break
        }
        return "home" === mr.layer.kind || "gamePage" === mr.layer.kind ? ((rr, Wr) => {
          const or = document.scrollingElement;
          return or instanceof HTMLElement && ![document.documentElement, document.body].some((Wr => {
            const or = getComputedStyle(Wr),
              mr = "y" === rr ? or.overflowY : or.overflowX;
            return "hidden" === mr || "clip" === mr
          })) && kr(or, rr, Wr) ? or : null
        })(Wr, or) : null
      };
    const WZ = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Nr.c)(Br.r), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const rr = nr.b.register({
              name: "cursor",
              isActive: () => "cursor" === fm(),
              onFrame: rr => {
                this.onFrame(rr)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: rr => (0, nr.c)(rr) || rr === (0, Xr.h)("menuConfirm") && (0, Hr.I)((0, Er.b)())
            }),
            Wr = (0, xm.j)((rr => {
              const Wr = rr.getRoot();
              Wr && this.layerPoints.delete(Wr), Wr === this.layerRoot && (this.layerRoot = null)
            })),
            or = gr.l.subscribe("appManagerUpdated|activeInputDevice", (rr => {
              "gamepad" !== rr && this.active && !this.hidden && this.hide()
            }));
          return () => {
            rr(), Wr(), gr.l.unsubscribe(or), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Er.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Un()
        }
        activate(rr) {
          this.active = !0, this.hidden = !1;
          const Wr = Fm();
          !Wr || Wr.root && Wr.root !== rr.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(rr), this.jumpTo(Wr.point))
        }
        jumpTo(rr) {
          this.state = {
            x: rr.x,
            y: rr.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Un())
        }
        onFrame(rr) {
          const Wr = Sm();
          if (!Wr) return;
          if (this.active || this.activate(Wr), this.followPage(Wr)) return;
          this.followLayer(Wr);
          const or = rr.wokeDevice ? (0, Er.b)() : null;
          if (or && this.jumpTo(or), !(0, Er.k)()) return void this.hide();
          const mr = (0, Xr.h)("menuToggleCursor");
          if (rr.wasPressed(mr)) return nr.b.consumeButton(mr), void Qm(this.getHandoff(null));
          if (this.handBackToFocus(rr)) return;
          const xr = (0, Xr.h)("menuConfirm"),
            Vr = (0, Xr.h)("menuSecondary");
          if (rr.wasPressed((0, Xr.h)("menuBack"))) return (0, Hr.k)(Wr.root) || (0, Hr.f)(Wr.root) || Em(), void this.Un();
          if (rm(null, rr, Wr)) return rr.wasReleased(xr) && this.press && (this.updateHit(!1), this.updateConfirm(rr, xr)), void this.Un();
          if (document.pointerLockElement) return void this.hide();
          const Zr = wm() ? {
              x: 0,
              y: 0
            } : (rr => {
              const Wr = (rr, Wr) => (rr ? 1 : 0) - (Wr ? 1 : 0);
              return {
                x: Wr(rr.isHeld("Right"), rr.isHeld("Left")),
                y: Wr(rr.isHeld("Down"), rr.isHeld("Up"))
              }
            })(rr),
            dr = (0, Sr.h)().moveDeadzone,
            Rr = ((rr, Wr) => {
              const or = (0, Br.l)(rr, Kr(Wr));
              return Math.hypot(or.x, or.y)
            })(rr.leftStick, dr) > 0 || 0 !== Zr.x || 0 !== Zr.y;
          if (this.hidden) {
            const Wr = rr.wasPressed(xr),
              or = rr.wasPressed(Vr);
            if (!Rr && !Qr(rr.rightStick) && !Wr && !or && !rr.wokeDevice) return void this.Un();
            if (this.hidden = !1, this.updateHit(!1), Wr || or) return Wr && (this.press = {
              kind: "ignored"
            }, rr.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Un()
          }
          this.movePendingPageStart(Rr);
          const gr = this.getPoint();
          this.state = lr(this.state, {
            stick: rr.leftStick,
            moveDeadzone: dr,
            dpad: Zr,
            dtMs: rr.dtMs,
            cursorSpeedPercent: (0, Sr.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Nr = this.state.x !== gr.x || this.state.y !== gr.y,
            Ur = [xr, Vr].some((Wr => rr.wasPressed(Wr) || rr.wasReleased(Wr)));
          (Nr || Ur || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Nr), this.updateConfirm(rr, xr), this.updateSecondary(rr, Vr), this.updateScroll(rr, Wr), this.Un()
        }
        followPage(rr) {
          const Wr = "home" === rr.layer.kind || "gamePage" === rr.layer.kind,
            or = this.page;
          if (this.page = Wr ? {
              key: (0, xm.p)(rr.layer),
              root: rr.root
            } : null, !this.page || !or || or.root !== rr.root || or.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(rr), "hybrid" === lm()) return pm = null, zm = null, Km.lock(), !0;
          const {
            key: mr
          } = this.page;
          return this.pendingPageStart = {
            root: rr.root,
            key: mr,
            returning: ox.notePageEnteredByCursor(mr),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(rr) {
          const Wr = this.pendingPageStart;
          if (!Wr) return;
          if (rr || Wr.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const or = Wr.returning ? ox.recallStop(Wr.root, Wr.key) : null;
          if (!or && Wr.returning && performance.now() - Wr.enteredAtMs < 1e3) return;
          const mr = null !== or && void 0 !== or ? or : ox.pickInitial(Wr.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Wr.enteredAtMs
          });
          mr && (this.pendingPageStart = null, this.jumpTo((0, Hr.C)(mr)))
        }
        setLayer(rr) {
          this.layerRoot = rr.root, this.layerOrder = rr.order
        }
        followLayer(rr) {
          var Wr;
          if (rr.root === this.layerRoot) return;
          null !== (Wr = this.layerRoot) && void 0 !== Wr && Wr.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const or = this.layerPoints.get(rr.root),
            mr = or && rr.order <= this.layerOrder ? or : ox.getLayerStartPoint(rr.root);
          this.setLayer(rr), this.jumpTo(mr)
        }
        getHandoff(rr) {
          var Wr;
          return {
            point: this.getPoint(),
            element: null !== (Wr = this.interactive) && void 0 !== Wr ? Wr : this.findDraggedSliderNearby(),
            direction: rr
          }
        }
        findDraggedSliderNearby() {
          const rr = this.draggedSlider;
          if (null === rr || void 0 === rr || !rr.isConnected) return null;
          const Wr = rr.getBoundingClientRect(),
            {
              y: or
            } = this.getPoint();
          return or >= Wr.top - 40 && or <= Wr.bottom + 40 ? rr : null
        }
        handBackToFocus(rr) {
          if (!wm()) return !1;
          const Wr = Br.C.find((Wr => rr.wasPressed(Wr)));
          return !!Wr && (or = this.getHandoff(Wr), pm = Nm(or), zm = null, Km.lock(), nr.b.handOffHeldInput(), !0);
          var or
        }
        getAssistContext() {
          const rr = this.interactive;
          if (null === rr || void 0 === rr || !rr.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Wr = rr.getBoundingClientRect();
          if (Wr.width > .4 * window.innerWidth || Wr.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const or = (0, Sr.h)().cursorMagnetism && !(0, yV.e)(rr) && !rr.closest("[data-pad-slider]"),
            mr = this.magnet && this.magnet !== rr && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Wr;
          return {
            overInteractive: !0,
            magnetTarget: or ? {
              x: mr.left + mr.width / 2,
              y: mr.top + mr.height / 2
            } : null
          }
        }
        updateHit(rr) {
          this.lastHitTestMs = performance.now();
          const Wr = this.getPoint(),
            or = document.elementFromPoint(Wr.x, Wr.y),
            mr = or && !(0, zr.n)(or) && (rr => {
              var Wr;
              const or = Sm();
              return !(or && !or.root.contains(rr) && !rr.closest(".tooltip-container")) || !(null !== (Wr = document.getElementById("root")) && void 0 !== Wr && Wr.contains(rr))
            })(or) ? or : null;
          if (mr !== this.hit) return (0, Hr.n)(this.hit, mr, Wr), this.hit = mr, void this.setInteractive(mr ? (rr => {
            const Wr = rr.closest(iV);
            if (Wr) {
              var or, mr;
              const rr = null !== (or = null === (mr = Wr.parentElement) || void 0 === mr ? void 0 : mr.closest("[data-pad-focusable]")) && void 0 !== or ? or : Wr;
              return (0, Pr.x)(rr) ? {
                element: null,
                magnet: null
              } : {
                element: rr,
                magnet: Wr
              }
            }
            const xr = jV(rr);
            return {
              element: xr,
              magnet: xr
            }
          })(mr) : {
            element: null,
            magnet: null
          });
          rr && mr && (0, Hr.n)(mr, mr, Wr)
        }
        setInteractive(rr) {
          let {
            element: Wr,
            magnet: or
          } = rr;
          this.interactive = Wr, this.magnet = or
        }
        clearHover() {
          this.hit && (0, Hr.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const rr = this.hit;
          if (!rr || (0, Hr.G)(rr)) return {
            kind: "ignored"
          };
          const Wr = (0, hm.d)(rr),
            or = rr.closest("[data-pad-slider]");
          return Wr && or ? {
            kind: "slider",
            slider: or,
            adjuster: Wr
          } : ((0, Hr.q)(rr, this.getPoint()), {
            kind: "pointer",
            target: rr
          })
        }
        applySliderFraction(rr) {
          var Wr;
          const or = rr.slider.getBoundingClientRect(),
            mr = or.height > or.width,
            xr = null === (Wr = rr.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect(),
            Vr = xr ? mr ? xr.height : xr.width : 0,
            Zr = (mr ? or.height : or.width) - Vr;
          if (Zr <= 0) return;
          const dr = mr ? or.bottom - Vr / 2 - this.state.y : this.state.x - or.left - Vr / 2;
          rr.adjuster.setFraction(Math.max(0, Math.min(1, dr / Zr)))
        }
        updateConfirm(rr, Wr) {
          rr.wasPressed(Wr) && (this.press = rr.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const or = this.press;
          if (!or) return;
          if (rr.isHeld(Wr)) return "slider" === or.kind && this.applySliderFraction(or), void this.updateRepeat();
          this.press = null;
          const mr = this.repeated;
          if (this.endRepeat(), !rr.wasReleased(Wr)) return void this.endPressWithoutClick(or);
          const xr = this.getPoint(),
            Vr = this.hit;
          if ("slider" === or.kind && or.adjuster.endDrag(), "pointer" === or.kind) {
            const rr = null !== Vr && void 0 !== Vr ? Vr : or.target.isConnected ? or.target : null;
            rr && (0, Hr.u)(rr, xr);
            const Wr = Vr && or.target.isConnected && !mr ? ((rr, Wr) => {
              for (let or = rr; or; or = or.parentElement)
                if (or.contains(Wr)) return or;
              return null
            })(or.target, Vr) : null;
            Wr && (ox.noteCursorActivation(Wr), (0, zr.i)(Wr, new MouseEvent("click", (0, Hr.M)(xr, 0, 0))), (0, Hr.h)(Wr), (0, Hr.K)(Wr) && (0, Hr.J)(Wr))
          }
        }
        beginRepeat() {
          var rr, Wr, or;
          const mr = null !== (rr = null === (Wr = this.hit) || void 0 === Wr ? void 0 : Wr.closest("[data-pad-repeat]")) && void 0 !== rr ? rr : null;
          this.repeatStop = mr, this.repeatKey = null !== (or = null === mr || void 0 === mr ? void 0 : mr.getAttribute("data-pad-repeat")) && void 0 !== or ? or : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const rr = this.repeatStop;
          if (!rr) return;
          const Wr = this.hit;
          rr.isConnected && !(0, Pr.x)(rr) && rr.getAttribute("data-pad-repeat") === this.repeatKey && Wr && rr.contains(Wr) ? rr.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, ox.noteCursorActivation(rr), (0, zr.i)(rr, new MouseEvent("click", (0, Hr.M)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(rr) {
          "slider" === rr.kind && rr.adjuster.endDrag(), "pointer" === rr.kind && rr.target.isConnected && (0, Hr.u)(rr.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(rr, Wr) {
          rr.wasPressed(Wr) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !rr.isHeld(Wr) && (this.secondaryArmed = !1, rr.wasReleased(Wr) && this.hit && (0, Hr.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(rr, Wr) {
          const or = Fr(rr.rightStick, rr.dtMs);
          if (0 === or.x && 0 === or.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + or.x,
            y: this.scrollRemainder.y + or.y
          };
          const mr = Math.trunc(this.scrollRemainder.x),
            xr = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - mr,
            y: this.scrollRemainder.y - xr
          };
          const Vr = this.hit;
          if (!Vr) return;
          let Zr = !1;
          if (0 !== xr) {
            const rr = rZ(Vr, "y", xr > 0 ? 1 : -1, Wr);
            rr && (rr.scrollBy({
              top: xr,
              behavior: "instant"
            }), Zr = !0)
          }
          if (0 !== mr) {
            const rr = rZ(Vr, "x", mr > 0 ? 1 : -1, Wr);
            rr && (rr.scrollBy({
              left: mr,
              behavior: "instant"
            }), Zr = !0)
          }
          Zr && (this.lastHitTestMs = -1 / 0)
        }
        Un() {
          Tr.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      oZ = () => {
        const rr = (0, Gr.useMemo)((() => new Jr), []),
          Wr = (0, Er.A)();
        return (0, Gr.useEffect)((() => {
          if (!Wr) return;
          let or = 0,
            mr = {
              of: null,
              atMs: 0,
              list: []
            };
          const xr = document.getElementsByClassName(Om),
            Vr = rr => {
              for (const Wr of [...xr]) Wr !== rr && Wr.classList.remove(Om)
            },
            Zr = () => {
              var Wr;
              or = requestAnimationFrame(Zr);
              const xr = (() => {
                const rr = ox.getFocused();
                if (ox.isActive() && null !== rr && void 0 !== rr && rr.isConnected) return rr;
                const Wr = WZ.getHighlighted();
                return null !== Wr && void 0 !== Wr && Wr.isConnected ? Wr : null
              })();
              Vr(xr), xr && !xr.classList.contains(Om) && xr.classList.add(Om);
              const dr = null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.closest("[data-pad-reticle-box]")) && void 0 !== Wr ? Wr : xr;
              rr.show(dr ? ((rr, Wr) => {
                let or = rr.left,
                  mr = rr.top,
                  xr = rr.right,
                  Vr = rr.bottom;
                for (const Zr of Wr) {
                  if (!Zr) continue;
                  const rr = cr(Zr);
                  or = Math.max(or, rr.left), mr = Math.max(mr, rr.top), xr = Math.min(xr, rr.right), Vr = Math.min(Vr, rr.bottom)
                }
                return xr <= or || Vr <= mr ? null : {
                  left: or,
                  top: mr,
                  width: xr - or,
                  height: Vr - mr
                }
              })(dr.getBoundingClientRect(), (rr => {
                const Wr = performance.now();
                return (mr.of !== rr || Wr - mr.atMs > 500) && (mr = {
                  of: rr,
                  atMs: Wr,
                  list: [Ar(rr, "y"), Ar(rr, "x")]
                }), mr.list
              })(dr)) : null)
            };
          return or = requestAnimationFrame(Zr), () => {
            cancelAnimationFrame(or), Vr(null), rr.hide()
          }
        }), [Wr, rr]), (0, Ir.jsx)(qr, {
          placer: rr,
          className: "PadFocusRing"
        })
      },
      mZ = (rr, Wr) => {
        rr.style.transform = `translate3d(${Wr.x}px, ${Wr.y}px, 0)`, rr.classList.toggle("Visible", Wr.visible), rr.classList.toggle("Pressed", Wr.pressed)
      },
      xZ = () => {
        const rr = (0, Gr.useRef)(null);
        return (0, Gr.useEffect)((() => {
          const Wr = Tr.subscribe((Wr => {
            rr.current && mZ(rr.current, Wr)
          }));
          return rr.current && mZ(rr.current, Tr.get()), Wr
        }), []), (0, Ir.jsx)("div", {
          ref: rr,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ir.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      VZ = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      ZZ = "PadOverThirdParty",
      dZ = new Set(VZ.map((rr => rr.id))),
      RZ = () => {
        const rr = VZ.map((rr => {
            let {
              id: Wr,
              find: or,
              startSelectors: mr
            } = rr;
            return (0, xm.l)({
              id: Wr,
              kind: "popup",
              getRoot: () => {
                const rr = or(),
                  Wr = rr ? ((rr, Wr) => {
                    var or;
                    for (const mr of Wr) {
                      const Wr = rr.querySelector(mr);
                      if (Wr) return Wr
                    }
                    return null !== (or = [...rr.querySelectorAll("button")].find((rr => !rr.matches(".fc-cta-consent")))) && void 0 !== or ? or : null
                  })(rr, mr) : null;
                if (rr && Wr && !Wr.hasAttribute("data-pad-default-focus")) {
                  for (const Wr of rr.querySelectorAll("[data-pad-default-focus]")) Wr.removeAttribute("data-pad-default-focus");
                  for (const Wr of rr.querySelectorAll("[data-pad-hint-bar-avoid]")) Wr.removeAttribute("data-pad-hint-bar-avoid");
                  Wr.setAttribute("data-pad-default-focus", ""), ((rr, Wr) => {
                    let or = rr;
                    for (let mr = rr.parentElement; mr && Wr.contains(mr) && !(mr.getBoundingClientRect().height >= window.innerHeight / 2); mr = mr.parentElement) or = mr;
                    return or
                  })(Wr, rr).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return rr
              },
              close: null,
              memoryKey: null
            })
          })),
          Wr = document.documentElement,
          or = Zr.f.onFrame((() => {
            const rr = (0, Er.k)() ? Sm() : null,
              or = !!rr && (mr = rr.layer, dZ.has(mr.id));
            var mr;
            Wr.classList.contains(ZZ) !== or && Wr.classList.toggle(ZZ, or)
          }));
        return () => {
          for (const Wr of rr) Wr();
          or(), Wr.classList.remove(ZZ)
        }
      },
      gZ = "PadLargePointer",
      XZ = () => {
        (0, Gr.useEffect)((() => {
          const rr = (0, zr.m)(document.body),
            Wr = ox.install(),
            or = WZ.install(),
            mr = RZ();
          return () => {
            rr(), Wr(), or(), mr()
          }
        }), []);
        const {
          largePointer: rr
        } = (0, Sr.n)(), Wr = (0, eV.v)() && rr;
        return (0, Gr.useEffect)((() => {
          if (Wr) return document.documentElement.classList.add(gZ), () => {
            document.documentElement.classList.remove(gZ)
          }
        }), [Wr]), (0, dr.createPortal)((0, Ir.jsxs)(Ir.Fragment, {
          children: [(0, Ir.jsx)(sV, {}), (0, Ir.jsx)(oZ, {}), (0, Ir.jsx)(xZ, {})]
        }), document.body)
      };
    var nZ = or(11310),
      SZ = or(11336),
      EZ = or(11317);
    or(11355);
    const BZ = (rr, Wr) => {
        const [or, mr] = (0, Gr.useState)(!1), [xr, Vr] = (0, Gr.useState)(null), Zr = (0, Gr.useRef)(null), dr = (0, Gr.useCallback)((rr => {
          Zr.current = rr, Vr(rr)
        }), []), Rr = (0, Gr.useCallback)((() => {
          mr(!1), dr(null)
        }), [dr]), Xr = (0, Gr.useCallback)((() => {
          mr(!0)
        }), []), nr = (0, Gr.useCallback)(((rr, Wr) => {
          dr((0, EZ.D)(rr, Wr, Zr.current))
        }), [dr]);
        (0, Gr.useLayoutEffect)((() => (Wr(or), (0, IV.t)(rr, or), gr.l.Un(IV.n), () => {
          Wr(!1), (0, IV.t)(rr, !1), gr.l.Un(IV.n)
        })), [or, rr, Wr]), (0, px.e)("appManagerUpdated|activeInputDevice", (rr => {
          "gamepad" !== rr && Rr()
        })), (0, px.e)("appManagerUpdated|gameState", (rr => {
          "inGame" !== rr && Rr()
        }));
        const Sr = () => {
          (0, go.p)() && Rr()
        };
        return (0, px.e)("appManagerUpdated|openEverythingMenuName", Sr), (0, px.e)("appManagerUpdated|openInGameMenuName", Sr), {
          open: or,
          picked: xr,
          pickedRef: Zr,
          show: Xr,
          aim: nr,
          close: Rr
        }
      },
      NZ = rr => {
        let {
          className: Wr,
          slotCount: or,
          picked: mr,
          slotLabel: xr,
          renderSlot: Vr,
          centre: Zr
        } = rr;
        const dr = Array.from({
          length: or
        }, ((rr, Wr) => Wr));
        return (0, Ir.jsx)("div", {
          className: er()("EmoteWheelOverlay PadRadialWheel", Wr),
          children: (0, Ir.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * EZ.n + "rem",
              height: 2 * EZ.n + "rem"
            },
            children: [(0, Ir.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${EZ.l} ${EZ.l}`,
              children: [dr.map((rr => (0, Ir.jsx)("path", {
                d: (0, EZ.r)(rr, or, EZ.f, EZ.g, EZ.h),
                className: er()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: rr === mr
                }),
                "aria-label": xr(rr)
              }, rr))), (0, Ir.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: EZ.f,
                cy: EZ.f,
                r: EZ.h
              }), (0, Ir.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: EZ.f,
                cy: EZ.f,
                r: EZ.g
              }), null !== mr && (0, Ir.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, EZ.r)(mr, or, EZ.f, EZ.g, EZ.h)
              })]
            }), dr.map((rr => {
              const Wr = (0, EZ.x)(rr, or);
              return (0, Ir.jsx)("div", {
                className: er()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: rr === mr
                }),
                style: {
                  left: `calc(50% + ${EZ.c*Math.cos(Wr)}rem)`,
                  top: `calc(50% + ${EZ.c*Math.sin(Wr)}rem)`
                },
                "aria-hidden": !0,
                children: Vr(rr)
              }, rr)
            })), (0, Ir.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Zr
            })]
          })
        })
      },
      UZ = EV.f.length,
      zZ = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = BZ("chat", ko.p), or = (0, AV.q)();
        return (0, px.e)(ko.l, (() => {
          Wr.open || (0, nZ.f)() || (0, SZ.r)() || "inGame" !== Rr.d.get("gameState") || (0, go.p)() || !(0, wo.b)() || Wr.show()
        })), (0, px.e)(ko.e, (rr => {
          Wr.open && Wr.aim(rr, UZ)
        })), (0, px.e)(ko.j, (() => {
          var rr;
          if (!Wr.open) return;
          const mr = Wr.pickedRef.current;
          null !== mr ? EV.i.claim(performance.now()) && (Wr.close(), null === (rr = (0, wo.b)()) || void 0 === rr || rr.sendLine(or[mr])) : Wr.close()
        })), (0, px.e)(ko.h, Wr.close), Wr.open ? (0, Ir.jsx)(NZ, {
          className: "QuickChatWheel",
          slotCount: UZ,
          picked: Wr.picked,
          slotLabel: rr => or[rr],
          renderSlot: rr => or[rr],
          centre: null !== Wr.picked ? or[Wr.picked] : rr("controller:quickChatPick")
        }) : null
      },
      DZ = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = BZ("actionButton", SZ.u), [or, mr] = (0, Gr.useState)([]);
        if ((0, px.e)(SZ.k, (rr => {
            Wr.open || (0, nZ.f)() || (0, ko.c)() || "inGame" !== Rr.d.get("gameState") || (0, go.p)() || (mr(rr), Wr.show())
          })), (0, px.e)(SZ.c, (rr => {
            Wr.open && Wr.aim(rr, or.length)
          })), (0, px.e)(SZ.g, (() => {
            if (!Wr.open) return;
            const rr = Wr.pickedRef.current;
            Wr.close(), null !== rr && gr.l.Un(SZ.n, or[rr])
          })), (0, px.e)(SZ.f, Wr.close), !Wr.open) return null;
        const Vr = null !== Wr.picked ? or[Wr.picked] : null;
        return (0, Ir.jsx)(NZ, {
          className: "ActionWheel",
          slotCount: or.length,
          picked: Wr.picked,
          slotLabel: Wr => {
            const mr = or[Wr];
            return "reload" === mr.kind ? rr("controller:gameplayReload") : "customButton" === mr.kind ? mr.description || mr.icon : "touchButton" === mr.kind && "string" === typeof mr.label ? mr.label : ""
          },
          renderSlot: rr => (0, Ir.jsx)(Ax, {
            action: or[rr]
          }),
          centre: Vr ? (0, Ir.jsx)(Ax, {
            action: Vr
          }) : rr("controller:actionWheelPick")
        })
      };
    var pZ = or(103);
    const KZ = () => ((0, Gr.useEffect)((() => {
        var rr, Wr;
        const or = (0, zr.m)(document.getElementById("root")),
          mr = (0, Er.c)(),
          xr = (() => {
            const rr = [gr.l.subscribe(Vx.d, (() => {
                gx("blockBreak")
              })), gr.l.subscribe("damagedByOtherPlayer", (0, xx.h)((() => {
                gx("damage")
              }))), gr.l.subscribe("yourAttackHit", (0, xx.h)((rr => {
                let {
                  hitSelf: Wr
                } = rr;
                Wr || gx("hit")
              })))],
              Wr = Zr.f.onActivePadChanged((rr => {
                rr && gx("connect")
              }));
            return () => {
              for (const Wr of rr) gr.l.unsubscribe(Wr);
              Wr()
            }
          })(),
          Vr = (() => {
            const rr = new Nx({
              getVisitId: Bx.getVisitSessionId,
              peekVisitId: Bx.peekVisitSessionId,
              readReportedVisitId: () => {
                const rr = Ex.j.getItem(Ux);
                return "string" === typeof rr ? rr : null
              },
              writeReportedVisitId: rr => {
                Ex.j.setItem(Ux, rr)
              },
              isPadActive: Er.k,
              getPadFamily: () => {
                var rr, Wr;
                return null !== (rr = null === (Wr = Zr.f.getActivePad()) || void 0 === Wr ? void 0 : Wr.family) && void 0 !== rr ? rr : null
              },
              canReport: nx.isBloxdGa4Ready,
              getInputType: Sx.e,
              Cn: nx.logControllerUsedToGtag
            });
            let Wr = 0,
              or = null;
            const mr = xr => {
                null === or && ("notReady" !== rr.check(xr) || null !== or || Wr >= 20 || (Wr++, or = setTimeout((() => {
                  or = null, mr(!1)
                }), 3e3)))
              },
              xr = gr.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                mr(!0)
              })),
              Vr = (0, Bx.onVisitStarted)((() => {
                Wr = 0, mr(!0)
              }));
            return () => {
              gr.l.unsubscribe(xr), Vr(), null !== or && clearTimeout(or)
            }
          })(),
          dr = Zr.f.onFrame(((rr, Wr, or) => {
            const mr = (0, Er.q)(rr, or);
            nr.b.dispatch(rr, Wr, mr)
          }));
        let Xr = null !== (rr = null === (Wr = Zr.f.getActivePad()) || void 0 === Wr ? void 0 : Wr.family) && void 0 !== rr ? rr : null;
        const Br = Zr.f.onActivePadChanged((rr => {
            var Wr, or;
            (nr.b.reset(), (0, Er.w)(), gr.l.Un(Zr.d, rr), (null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.family) && void 0 !== Wr ? Wr : null) !== Xr) && (Xr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.family) && void 0 !== or ? or : null, gr.l.Un(Sr.b, (0, Sr.h)()));
            !rr && (0, Er.k)() && (0, Er.y)(Rr.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Nr = () => {
            "visible" !== document.visibilityState && nr.b.clear()
          },
          Ur = () => {
            nr.b.clear()
          };
        document.addEventListener("visibilitychange", Nr), window.addEventListener("blur", Ur), Zr.f.start(), (0, Xx.j)();
        const Dr = null;
        return () => {
          or(), mr(), xr(), Vr(), dr(), Br(), document.removeEventListener("visibilitychange", Nr), window.removeEventListener("blur", Ur), Zr.f.stop(), null === Dr || void 0 === Dr || Dr()
        }
      }), []), (0, Ir.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ir.jsx)(bx, {}), (0, Ir.jsx)(Hx, {}), (0, Ir.jsx)(ux, {}), (0, Ir.jsx)(GV, {}), (0, Ir.jsx)(XZ, {}), (0, Ir.jsx)(zZ, {}), (0, Ir.jsx)(DZ, {})]
      })),
      LZ = () => pZ.featureFlags.useControllerSupport ? (0, Ir.jsx)(KZ, {}) : null;
    var lZ = or(10674),
      QZ = or(11360);
    const FZ = new Set(Xx.f),
      aZ = rr => `${QZ.i}${(0,Sr.l)()}/${rr}`,
      CZ = rr => {
        if (!(0, QZ.g)(rr)) return null;
        const [Wr, or] = rr.slice(QZ.i.length).split("/");
        return (0, lZ.f)(Wr) && FZ.has(or) ? (0, Xx.d)(Wr, or) : null
      };
    var AZ = or(11363);
    const fZ = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Er.A)(), {
          gameState: or,
          isUiHidden: mr
        } = (0, Rr.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Vr,
          sneakMode: Zr
        } = (0, Sr.n)(), [dr, gr] = (0, Gr.useState)(AZ.b);
        return (0, px.e)(cx.t, gr), Wr && !mr && "inGame" === or && dr ? (0, Ir.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Vr && (0, Ir.jsx)(ax, {
            glyph: (0, Xr.h)("toggle" === Zr ? "sneak" : "sneakToggle")
          }), (0, Ir.jsx)("span", {
            children: rr("controller:gameplaySneaking")
          })]
        }) : null
      },
      wZ = 12,
      OZ = rr => {
        let {
          trigger: Wr,
          className: or,
          children: mr
        } = rr;
        const xr = (0, Gr.useRef)(null);
        return (0, Gr.useEffect)((() => {
          let rr = 0;
          const or = Ar(Wr, "y"),
            mr = () => {
              rr = requestAnimationFrame(mr);
              const Vr = xr.current;
              if (!Vr || null === Wr || void 0 === Wr || !Wr.isConnected) return;
              const {
                left: Zr,
                top: dr
              } = function(rr, Wr, or) {
                let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Vr = rr.left + rr.width / 2,
                  Zr = Math.max(wZ, or.width - wZ - Wr.width),
                  dr = Math.min(Math.max(Vr - Wr.width / 2, wZ), Zr),
                  Rr = or.height - mr;
                let gr = 0,
                  Xr = Rr;
                if (xr) {
                  const rr = Math.max(0, xr.top),
                    mr = Math.min(Rr, xr.bottom);
                  mr - rr >= Math.max(or.height / 2, Wr.height + 24) && (gr = rr, Xr = mr)
                }
                const nr = rr.top + rr.height / 2 < (gr + Xr) / 2 ? Xr - wZ - Wr.height : gr + wZ;
                return {
                  left: dr,
                  top: Math.max(wZ, nr)
                }
              }(Wr.getBoundingClientRect(), {
                width: Vr.offsetWidth,
                height: Vr.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(qV)) || 0, null !== or && void 0 !== or && or.isConnected ? or.getBoundingClientRect() : null);
              Vr.style.transform = `translate3d(${Math.round(Zr)}px, ${Math.round(dr)}px, 0)`, Vr.style.visibility = "visible"
            };
          return mr(), () => {
            cancelAnimationFrame(rr)
          }
        }), [Wr]), (0, Ir.jsx)("div", {
          ref: xr,
          className: or,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: mr
        })
      };
    var kZ = or(1644),
      hZ = or(11369),
      cZ = or(1733),
      bZ = or(3985),
      GZ = or(11374),
      tZ = or(11380);
    const eZ = {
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
      IZ = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Er.A)(), or = (0, hZ.b)(), mr = (0, Mx.n)("_tasks"), Vr = (0, Mx.n)("_availableLeaderboards");
        if (!Wr) return null;
        const Zr = (rr => {
          let {
            hasShop: Wr,
            hasTasksOrLeaderboards: or,
            canInvite: mr
          } = rr;
          const xr = [];
          return Wr && xr.push("shop"), or && xr.push("tasks"), mr && xr.push("invite"), xr.push("leave"), xr
        })({
          hasShop: or,
          hasTasksOrLeaderboards: !(!mr && !Vr),
          canInvite: (0, bZ.c)()
        });
        return (0, Ir.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Zr.map((Wr => {
            const {
              icon: or,
              labelKey: mr
            } = eZ[Wr], xr = "leave" === Wr ? cZ.T : cZ.e;
            return (0, Ir.jsx)(xr, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (rr => {
                  switch (rr) {
                    case "shop":
                      return gr.l.Un(tZ.k), void Rr.d.set({
                        openEverythingMenuName: Ro.o.SHOP
                      });
                    case "tasks":
                      return void gr.l.Un("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, bZ.h)();
                    case "leave":
                      (0, GZ.d)()
                  }
                })(Wr)
              },
              children: (0, Ir.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ir.jsx)(kZ.e, {
                  name: or
                }), (0, Ir.jsx)("span", {
                  children: rr(mr)
                })]
              })
            }, Wr)
          }))
        })
      };
    var vZ = or(2298);
    const MZ = Br.y,
      JZ = ["forward", "backward", "left", "right", "sprint"],
      qZ = rr => rr.ctrlKey || rr.altKey || "Alt" === rr.key || "ArrowUp" === rr.key || "ArrowDown" === rr.key || "Tab" === rr.code || "/" === rr.key || "Slash" === rr.code;
    class HZ {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Br.T).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(rr) {
        this.armed = rr
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Wr ? !rr.repeat && this.swallowedKeys.delete(rr.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(rr.code),
          continues: !1
        } : "Escape" === rr.key || rr.repeat && !this.swallowedKeys.has(rr.code) ? {
          swallow: !1,
          continues: !1
        } : or ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(rr.code), {
          swallow: !0,
          continues: (0, Er.g)(rr)
        })
      }
      onKeyUp(rr) {
        return this.swallowedKeys.delete(rr.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xr = (0, Br.q)(rr.values, this.previousHeld),
          Vr = null === or ? -1 : (0, Br.m)(or),
          Zr = Vr >= 0 && xr[Vr] && !this.previousHeld[Vr],
          dr = xr.some(((rr, Wr) => rr && !this.previousHeld[Wr] && Wr !== Vr)),
          Rr = Math.hypot(rr.leftStick.x, rr.leftStick.y) >= MZ,
          gr = Math.hypot(rr.rightStick.x, rr.rightStick.y) >= MZ,
          Xr = Rr && !this.leftStickWasPressed || gr && !this.rightStickWasPressed;
        this.previousHeld = xr, this.leftStickWasPressed = Rr, this.rightStickWasPressed = gr;
        let nr = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, nr = !0);
        const Sr = !Wr && Zr && !mr,
          Er = !Sr && this.armed && !Wr && (dr || Xr);
        return (Sr || Er) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Er, nr = !0), {
          continues: Er,
          back: Sr,
          consumeHeld: nr
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const uZ = new Set([...vZ.o, ...vZ.J]),
      TZ = rr => ((rr, Wr, or) => {
        const mr = Object.keys(Wr).filter((mr => !or.has(mr) && Wr[mr].includes(rr)));
        return mr.length > 0 && mr.every((rr => JZ.includes(rr)))
      })(rr, vZ.B, uZ),
      YZ = (rr, Wr, or) => {
        const mr = new HZ,
          xr = rr => {
            if (!rr.isTrusted) return;
            const {
              swallow: or,
              continues: xr
            } = mr.onKeyDown(rr, !(0, Er.H)(rr) || (0, mx.i)() || (0, go.p)(), TZ(rr.code));
            or && (rr.stopImmediatePropagation(), qZ(rr) && rr.preventDefault()), xr && ((0, Er.y)("keyboardMouse"), Wr())
          },
          Vr = rr => {
            rr.isTrusted && mr.onKeyUp(rr) && (rr.stopImmediatePropagation(), qZ(rr) && rr.preventDefault())
          },
          dr = () => {
            mr.forgetKeys()
          };
        window.addEventListener("keydown", xr, !0), window.addEventListener("keyup", Vr, !0), window.addEventListener("blur", dr);
        const Rr = Zr.f.onFrame((rr => {
            const xr = nr.b.getActiveConsumerName(),
              Vr = or(),
              Zr = Vr ? (0, Xr.h)("menuBack") : null,
              dr = null !== xr && "gameplay" !== xr,
              {
                continues: Rr,
                back: gr,
                consumeHeld: Br
              } = mr.onPadFrame(rr, dr, Zr, (0, Er.o)(rr));
            if (Br) {
              const rr = (0, Sr.h)().swapSticks ? "right" : "left";
              nr.b.consumeAllHeld(mr.consumeLeavesMoveStick() ? rr : null)
            }
            gr ? null === Vr || void 0 === Vr || Vr() : Rr && Wr()
          })),
          gr = (0, mx.l)(`pressToContinue:${rr}`, (() => mr.blocksGameplay()));
        return {
          setArmed: rr => {
            mr.setArmed(rr)
          },
          dispose: () => {
            window.removeEventListener("keydown", xr, !0), window.removeEventListener("keyup", Vr, !0), window.removeEventListener("blur", dr), Rr(), gr()
          }
        }
      };
    var sZ = or(8896),
      yZ = or(5748),
      iZ = or(5452),
      PZ = or(10681);
    const jZ = rr => {
        let {
          text: Wr
        } = rr;
        return (0, Ir.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Wr
        })
      },
      rd = rr => {
        let {
          label: Wr,
          hint: or,
          options: mr,
          value: Vr,
          onChange: Zr
        } = rr;
        const {
          t: dr
        } = (0, xr.v)();
        return (0, Ir.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ir.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ir.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ir.jsx)("div", {
                className: "SliderText",
                children: Wr
              }), or && (0, Ir.jsx)("div", {
                className: "ControllerSettingsHint",
                children: or
              })]
            }), (0, Ir.jsx)(iZ.e, {
              options: mr.map((rr => ({
                label: "label" in rr ? rr.label : dr(rr.labelKey),
                value: rr.value
              }))),
              value: Vr,
              onChange: rr => {
                Zr(rr.value)
              }
            })]
          })
        })
      },
      Wd = rr => {
        let {
          settingKey: Wr,
          label: or,
          range: mr,
          format: xr
        } = rr;
        const Vr = (0, Sr.n)();
        return (0, Ir.jsx)(sZ.i, {
          name: or,
          min: mr.min,
          max: mr.max,
          step: mr.step,
          padStep: mr.step,
          initValue: Vr[Wr],
          format: xr,
          onChange: rr => {
            (0, Sr.m)({
              [Wr]: (0, PZ.y)(rr, mr)
            })
          }
        })
      };
    var od = or(11387),
      md = or(11395);
    const xd = rr => rr instanceof DOMException && ("SecurityError" === rr.name || "NotAllowedError" === rr.name),
      Vd = rr => {
        const [Wr] = [...rr.controllers].sort(((rr, Wr) => md.p[rr] - md.p[Wr]));
        return md.o[Wr]
      },
      Zd = rr => {
        (0, od.d)().allowPhoneMotion().catch((Wr => {
          rr && xd(Wr) ? rr() : console.warn("Could not enable the motion sensor", Wr)
        }))
      },
      dd = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Rd = rr => {
        let {
          status: Wr
        } = rr;
        const {
          t: or
        } = (0, xr.v)(), [mr, Vr] = (0, Gr.useState)(null), Zr = `${Wr.controllers.join(",")}|${Wr.phoneMotion}`;
        (0, Gr.useEffect)((() => {
          Vr(null)
        }), [Zr]);
        const dr = () => {
          (0, od.d)().connectController().then((rr => {
            Vr(rr > 0 ? "openFailed" : null)
          })).catch((rr => {
            xd(rr) ? Vr("needsClick") : console.warn("Could not connect motion controller", rr)
          }))
        };
        if (Wr.hidSupported) {
          let rr = or("controller:settingsGyroConnectHint");
          return "needsClick" === mr ? rr = or("controller:settingsGyroConnectNeedsClick") : "openFailed" === mr ? rr = or("controller:settingsGyroOpenFailed") : Wr.controllers.length > 0 && (rr = or("controller:settingsGyroConnected", {
            name: Vd(Wr)
          })), (0, Ir.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ir.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ir.jsx)("div", {
                className: "ControllerSettingsHint",
                children: rr
              }), (0, Ir.jsx)(cZ.e, {
                onClick: dr,
                children: or("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Wr.phoneMotion) return (0, Ir.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ir.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === mr && (0, Ir.jsx)("div", {
              className: "ControllerSettingsHint",
              children: or("controller:settingsGyroAllowNeedsTap")
            }), (0, Ir.jsx)(cZ.e, {
              onClick: () => {
                Zd((() => {
                  Vr("needsTap")
                }))
              },
              children: or("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Rr = dd[Wr.phoneMotion];
        return Rr ? (0, Ir.jsx)("div", {
          className: "ControllerSettingsHint",
          children: or(Rr)
        }) : null
      },
      gd = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Sr.n)(), or = (0, od.f)(), mr = (0, Er.D)(), Vr = !or.hidSupported && or.phoneSupported && !or.padConnected, Zr = (or.hidSupported || or.phoneSupported) && !Vr, dr = (0, Xr.h)("pause");
        return (0, Ir.jsxs)(Ir.Fragment, {
          children: [(0, Ir.jsx)(jZ, {
            text: rr("controller:settingsGyro")
          }), Vr && (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsGyroPhoneNeedsController")
          }), !Zr && !Vr && (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr(or.hidBlocked || or.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Zr && (0, Ir.jsx)(sZ.b, {
            label: rr(or.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Wr.gyroAiming,
            onClick: rr => {
              var Wr, or;
              (0, Sr.m)({
                gyroAiming: rr
              });
              const mr = null === (Wr = null === (or = navigator.userActivation) || void 0 === or ? void 0 : or.isActive) || void 0 === Wr || Wr;
              if (!rr || !mr) return;
              const xr = (0, od.d)(),
                Vr = xr.getStatus();
              Vr.hidSupported ? xr.connectControllerIfNoneGranted().catch((rr => {
                console.warn("Motion controller picker unavailable", rr)
              })) : "needsPermission" === Vr.phoneMotion && Zd()
            },
            circleInfoText: rr(or.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Zr && or.hidSupported && (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsGyroSteamHint")
          }), Zr && Wr.gyroAiming && (0, Ir.jsxs)(Ir.Fragment, {
            children: [(0, Ir.jsx)(Rd, {
              status: or
            }), (0, Ir.jsx)(Wd, {
              settingKey: "gyroSensitivity",
              label: rr("controller:settingsGyroSensitivity"),
              range: PZ.T,
              format: PZ.K
            }), (0, Ir.jsx)(rd, {
              label: rr("controller:settingsGyroActivation"),
              hint: "aiming" === Wr.gyroActivation && (0, Ir.jsx)(yZ.e, {
                text: rr("controller:settingsGyroAimingHint", {
                  button: yZ.g
                }),
                glyph: (0, Xr.h)("use")
              }),
              options: PZ.R,
              value: Wr.gyroActivation,
              onChange: rr => {
                (0, Sr.m)({
                  gyroActivation: rr
                })
              }
            }), "button" === Wr.gyroActivation && (0, Ir.jsx)(rd, {
              label: rr("controller:settingsGyroButton"),
              hint: rr("controller:settingsGyroButtonHint"),
              options: PZ.v.filter((rr => rr !== dr || rr === Wr.gyroButton)).map((rr => ({
                label: Fx(mr, rr),
                value: rr
              }))),
              value: Wr.gyroButton,
              onChange: rr => {
                (0, Sr.m)({
                  gyroButton: rr
                })
              }
            })]
          })]
        })
      };
    var Xd = or(1933);
    const nd = () => {
      const {
        t: rr
      } = (0, xr.v)(), Wr = (0, Sr.n)(), or = (0, Er.D)();
      return (0, Ir.jsxs)(Ir.Fragment, {
        children: [(0, Ir.jsx)(jZ, {
          text: rr("controller:settingsAccessibility")
        }), (0, Ir.jsx)(sZ.b, {
          label: rr("controller:settingsSwapConfirmBack"),
          checked: (0, Xr.J)(Wr.swapConfirmBack, or),
          onClick: rr => {
            (0, Sr.m)({
              swapConfirmBack: rr === (0, Xr.J)(null, or) ? null : rr
            }), Xd.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: rr("controller:settingsSwapConfirmBackInfo")
        }), (0, Ir.jsx)(rd, {
          label: rr("controller:settingsButtonRepeat"),
          hint: rr("controller:settingsButtonRepeatHint"),
          options: PZ.t,
          value: Wr.buttonRepeat,
          onChange: rr => {
            (0, Sr.m)({
              buttonRepeat: rr
            })
          }
        }), (0, Ir.jsx)(rd, {
          label: rr("controller:settingsTapHoldTime"),
          hint: rr("controller:settingsTapHoldTimeHint"),
          options: PZ.Hb,
          value: Wr.tapHoldTime,
          onChange: rr => {
            (0, Sr.m)({
              tapHoldTime: rr
            })
          }
        }), (0, Ir.jsx)(rd, {
          label: rr("controller:settingsEmoteButton"),
          hint: rr("wheel" === Wr.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: PZ.F,
          value: Wr.emoteButton,
          onChange: rr => {
            (0, Sr.m)({
              emoteButton: rr
            })
          }
        }), (0, Ir.jsx)(rd, {
          label: rr("controller:settingsAttackMode"),
          hint: rr("toggle" === Wr.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: PZ.s,
          value: Wr.attackMode,
          onChange: rr => {
            (0, Sr.m)({
              attackMode: rr
            })
          }
        }), (0, Ir.jsx)(sZ.b, {
          label: rr("controller:settingsLargePointer"),
          checked: Wr.largePointer,
          onClick: rr => {
            (0, Sr.m)({
              largePointer: rr
            })
          },
          circleInfoText: rr("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Sd = or(11404);
    const Ed = new class {
        constructor(rr) {
          this.router = rr, this.current = null
        }
        claim(rr, Wr) {
          const or = this.current;
          or && (this.current = null, or.release(), or.onTakenOver());
          const mr = this.router.register({
              ...rr,
              name: "capture"
            }),
            xr = {
              release: mr,
              onTakenOver: Wr
            };
          return this.current = xr, () => {
            this.current === xr && (this.current = null), mr()
          }
        }
      }(nr.b),
      Bd = rr => {
        (0, Gr.useEffect)((() => {
          if (!rr) return;
          const Wr = rr();
          let or = !1;
          const mr = () => {
              or || (or = !0, Wr.onEnd())
            },
            xr = Ed.claim({
              isActive: () => !or,
              onFrame: rr => {
                Wr.onFrame(rr, mr)
              }
            }, mr),
            Vr = void 0 === Wr.timeoutMs ? void 0 : window.setTimeout(mr, Wr.timeoutMs),
            Zr = rr => {
              "Escape" === rr.key && (rr.preventDefault(), rr.stopPropagation(), mr())
            };
          return window.addEventListener("keydown", Zr, !0), () => {
            or = !0, xr(), window.clearTimeout(Vr), window.removeEventListener("keydown", Zr, !0)
          }
        }), [rr])
      },
      Nd = rr => {
        let {
          row: Wr,
          capturing: or,
          onCapture: mr,
          holdFillRef: Vr,
          onRebind: Zr,
          swapped: dr
        } = rr;
        const {
          t: Rr
        } = (0, xr.v)();
        if ("fixed" === Wr.kind) return (0, Ir.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ir.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ir.jsx)("div", {
              className: "ControlName",
              children: Rr(Wr.labelKey)
            }), (0, Ir.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ir.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ir.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ir.jsx)(ax, {
                    glyph: "move" === Wr.stick ? (0, Xr.s)() : (0, Xr.o)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: gr
        } = Wr, nr = (0, Xr.h)(gr), Sr = (0, Xr.k)(gr), Er = nr !== Sr && (0, Xr.c)(gr, Sr);
        return (0, Ir.jsxs)("div", {
          className: er()("ControlRow PadControlRow", {
            Capturing: or
          }),
          children: [(0, Ir.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ir.jsx)("div", {
              className: "ControlName",
              children: Rr(PZ.l[gr])
            }), (0, Ir.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!or && (0, Ir.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ir.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    mr(gr)
                  },
                  children: (0, Ir.jsx)(ax, {
                    glyph: nr
                  })
                }), Er && (0, Ir.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Rr("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Zr(gr, Sr)
                  },
                  children: (0, Ir.jsx)(kZ.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), or && (0, Ir.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ir.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ir.jsx)("span", {
                    children: Rr("controller:settingsCapturePrompt")
                  }), (0, Ir.jsx)("div", {
                    ref: Vr,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ir.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    mr(null)
                  },
                  children: "\xd7"
                })]
              }), or && (0, Ir.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ir.jsx)(yZ.e, {
                  text: Rr((0, Xr.c)(gr, (0, Xr.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: yZ.g
                  }),
                  glyph: (0, Xr.h)("menuBack")
                })
              })]
            })]
          }), dr.map((rr => (0, Ir.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ir.jsx)(yZ.e, {
              text: Rr("controller:settingsSwapNotice", {
                action: Rr(PZ.l[rr]),
                button: yZ.g
              }),
              glyph: (0, Xr.h)(rr)
            })
          }, rr))), or && (0, Ir.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${PZ.x}ms`
            }
          })]
        })
      },
      Ud = [],
      zd = rr => {
        let {
          layoutSetting: Wr
        } = rr;
        const {
          t: or
        } = (0, xr.v)(), mr = (0, Sr.n)();
        (0, Er.D)();
        const Vr = (0, Gr.useRef)(null),
          [Zr, dr] = (0, Gr.useState)(null),
          Rr = (0, Gr.useCallback)(((rr, Wr) => {
            const or = (0, Sr.h)().bindings;
            (0, Xr.C)(rr, Wr);
            const mr = (0, Xr.v)(or, rr);
            dr(mr.length > 0 ? {
              action: rr,
              swapped: mr
            } : null)
          }), []),
          [gr, Nr] = ((rr, Wr) => {
            const [or, mr] = (0, Gr.useState)(null), xr = (0, Gr.useMemo)((() => or ? () => {
              const xr = (0, Xr.h)("menuBack"),
                Vr = new PZ.e(xr, (0, Xr.h)("menuConfirm"), (rr => (0, Xr.c)(or, rr)));
              return {
                onFrame: (mr, Zr) => {
                  var dr;
                  const Rr = mr.frame.timestampMs,
                    gr = Vr.update({
                      ...mr,
                      isDown: rr => (0, Br.G)(mr.frame.values, rr)
                    }, Rr);
                  null === (dr = rr.current) || void 0 === dr || dr.style.setProperty("width", 100 * Vr.getBindHoldProgress(Rr) + "%"), gr && ("bind" === gr.kind ? (nr.b.consumeButton(gr.button), Wr(or, gr.button)) : nr.b.consumeButton(xr), Zr())
                },
                onEnd: () => {
                  mr(null)
                },
                timeoutMs: PZ.x
              }
            } : null), [or, rr, Wr]);
            return Bd(xr), [or, mr]
          })(Vr, Rr),
          Ur = rr => {
            rr && dr(null), Nr(rr)
          };
        (0, Gr.useEffect)((() => {
          if (!Zr) return;
          const rr = window.setTimeout((() => {
            dr(null)
          }), PZ.Fb);
          return () => {
            window.clearTimeout(rr)
          }
        }), [Zr]);
        const zr = !mr.swapSticks && 0 === Object.keys(mr.bindings).length;
        return (0, Ir.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ir.jsx)("div", {
            className: "SliderText",
            children: or("controller:settingsRemap")
          }), (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: or("controller:settingsRemapHint")
          }), (0, Ir.jsx)(cZ.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: zr,
            onClick: () => {
              Ur(null), dr(null), (0, Xr.G)()
            },
            children: or("controller:settingsResetAll")
          }), Wr, PZ.vb.map(((rr, Wr) => (0, Ir.jsx)(Sd.c, {
            title: or(rr.titleKey),
            defaultOpen: 0 === Wr,
            children: rr.rows.map((rr => (0, Ir.jsx)(Nd, {
              row: rr,
              capturing: "action" === rr.kind && rr.action === gr,
              onCapture: Ur,
              holdFillRef: Vr,
              onRebind: Rr,
              swapped: "action" === rr.kind && (null === Zr || void 0 === Zr ? void 0 : Zr.action) === rr.action ? Zr.swapped : Ud
            }, "action" === rr.kind ? rr.action : rr.labelKey)))
          }, rr.titleKey)))]
        })
      },
      Dd = rr => {
        let {
          deadzone: Wr,
          dotRef: or,
          labelKey: mr
        } = rr;
        const {
          t: Vr
        } = (0, xr.v)();
        return (0, Ir.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ir.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ir.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Wr + "%",
                height: 100 * Wr + "%"
              }
            }), (0, Ir.jsx)("div", {
              ref: or,
              className: "ControllerTesterDot"
            })]
          }), (0, Ir.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Vr(mr)
          })]
        })
      },
      pd = (rr, Wr, or, mr) => {
        var xr;
        rr && (rr.style.left = 50 + 50 * Math.max(-1, Math.min(1, Wr.x)) + "%", rr.style.top = 50 + 50 * Math.max(-1, Math.min(1, Wr.y)) + "%", null === (xr = rr.parentElement) || void 0 === xr || xr.classList.toggle("Active", mr || Math.hypot(Wr.x, Wr.y) > or))
      },
      Kd = rr => {
        const Wr = {
            deadzone: rr.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          or = {
            deadzone: rr.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return rr.swapSticks ? {
          left: or,
          right: Wr
        } : {
          left: Wr,
          right: or
        }
      },
      Ld = () => {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (() => {
          const [rr, Wr] = (0, Gr.useState)((() => Zr.f.getActivePad()));
          return (0, px.e)(Zr.d, (() => {
            Wr(Zr.f.getActivePad())
          })), rr
        })(), or = Kd((0, Sr.n)()), mr = (0, Gr.useRef)(null), Vr = (0, Gr.useRef)(null), dr = (0, Gr.useRef)([]), Rr = (0, Gr.useRef)(null), gr = (0, Gr.useRef)(null), [Er, Nr] = (rr => {
          const [Wr, or] = (0, Gr.useState)(!1), mr = (0, Gr.useMemo)((() => Wr ? () => {
            const Wr = (0, Xr.h)("menuBack"),
              mr = new PZ.i;
            return {
              onFrame: (or, xr) => {
                var Vr;
                const Zr = mr.update({
                  pressed: or.wasPressed(Wr),
                  held: or.isHeld(Wr)
                }, or.frame.timestampMs);
                null === (Vr = rr.current) || void 0 === Vr || Vr.style.setProperty("width", 100 * Zr + "%"), Zr >= 1 && (nr.b.consumeButton(Wr), xr())
              },
              onEnd: () => {
                or(!1)
              }
            }
          } : null), [Wr, rr]);
          return Bd(mr), [Wr, or]
        })(Vr);
        (0, Gr.useEffect)((() => {
          const rr = rr => {
            for (const or of Br.X) {
              const Wr = (0, Br.m)(or),
                mr = dr.current[Wr];
              if (!mr) continue;
              const xr = rr.values[Wr];
              mr.classList.toggle("Pressed", xr >= Br.y), (0, Br.K)(Wr) && mr.style.setProperty("--trigger-fill", `${Math.round(100*xr)}%`)
            }
            const Wr = Kd((0, Sr.h)());
            pd(Rr.current, rr.leftStick, Wr.left.deadzone, rr.values[(0, Br.m)("LS")] >= Br.y), pd(gr.current, rr.rightStick, Wr.right.deadzone, rr.values[(0, Br.m)("RS")] >= Br.y)
          };
          return Wr || rr((0, Br.v)()), Zr.f.onFrame(rr)
        }), [Wr]), (0, Gr.useEffect)((() => {
          Wr || Nr(!1)
        }), [Wr, Nr]), (0, Gr.useEffect)((() => {
          var rr;
          Er && (null === (rr = mr.current) || void 0 === rr || rr.scrollIntoView({
            block: "nearest"
          }))
        }), [Er]);
        const Ur = PZ.nb.find((rr => rr.value === (null === Wr || void 0 === Wr ? void 0 : Wr.family)));
        return (0, Ir.jsxs)("div", {
          ref: mr,
          className: er()("SettingBox ControllerTester", {
            Testing: Er
          }),
          children: [(0, Ir.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ir.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Wr && (0, Ir.jsx)("div", {
                children: rr("controller:settingsTesterFamily", {
                  family: Ur ? rr(Ur.labelKey) : Wr.family
                })
              }), Wr && (0, Ir.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Wr.id
              }), !Wr && (0, Ir.jsx)("div", {
                children: rr("controller:settingsTesterNoPad")
              })]
            }), (Wr || Er) && (0, Ir.jsx)(cZ.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Nr(!Er)
              },
              children: rr(Er ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Wr && !Er && (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsTesterHint")
          }), Er && (0, Ir.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ir.jsx)(yZ.e, {
              text: rr("controller:settingsTesterTesting", {
                button: yZ.g
              }),
              glyph: (0, Xr.h)("menuBack")
            }), (0, Ir.jsx)("div", {
              ref: Vr,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ir.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ir.jsx)(Dd, {
              deadzone: or.left.deadzone,
              dotRef: Rr,
              labelKey: or.left.labelKey
            }), (0, Ir.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Br.X.map((rr => {
                const or = (0, Br.m)(rr);
                return (0, Ir.jsx)("div", {
                  ref: rr => {
                    dr.current[or] = rr
                  },
                  className: (0, Br.K)(or) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ir.jsx)(ax, {
                    glyph: rr,
                    family: null === Wr || void 0 === Wr ? void 0 : Wr.family
                  })
                }, rr)
              }))
            }), (0, Ir.jsx)(Dd, {
              deadzone: or.right.deadzone,
              dotRef: gr,
              labelKey: or.right.labelKey
            })]
          })]
        })
      },
      ld = (0, Gr.memo)((function() {
        const {
          t: rr
        } = (0, xr.v)(), Wr = (0, Sr.n)(), [or, mr] = (0, Gr.useState)(!1);
        return (0, Gr.useEffect)((() => {
          if (!or) return;
          const rr = window.setTimeout((() => {
            mr(!1)
          }), PZ.Fb);
          return () => {
            window.clearTimeout(rr)
          }
        }), [or]), (0, Ir.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ir.jsx)(jZ, {
            text: rr("controller:settingsLook")
          }), (0, Ir.jsx)(Wd, {
            settingKey: "lookSensitivityX",
            label: rr("controller:settingsLookSensitivityX"),
            range: PZ.yb,
            format: PZ.O
          }), (0, Ir.jsx)(Wd, {
            settingKey: "lookSensitivityY",
            label: rr("controller:settingsLookSensitivityY"),
            range: PZ.yb,
            format: PZ.O
          }), (0, Ir.jsx)(Wd, {
            settingKey: "aimLookSensitivity",
            label: rr("controller:settingsAimLookSensitivity"),
            range: PZ.p,
            format: PZ.O
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsLookCurve"),
            hint: rr("controller:settingsLookCurveHint"),
            options: PZ.fb,
            value: Wr.lookCurve,
            onChange: rr => {
              (0, Sr.m)({
                lookCurve: rr
              })
            }
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsInvertLookX"),
            checked: Wr.invertLookX,
            onClick: rr => {
              (0, Sr.m)({
                invertLookX: rr
              })
            }
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsInvertLookY"),
            checked: Wr.invertLookY,
            onClick: rr => {
              (0, Sr.m)({
                invertLookY: rr
              })
            }
          }), (0, Ir.jsx)(Wd, {
            settingKey: "lookDeadzone",
            label: rr("controller:settingsLookDeadzone"),
            range: PZ.E,
            format: PZ.H
          }), (0, Ir.jsx)(gd, {}), (0, Ir.jsx)(jZ, {
            text: rr("controller:settingsMovement")
          }), (0, Ir.jsx)(Wd, {
            settingKey: "moveDeadzone",
            label: rr("controller:settingsMoveDeadzone"),
            range: PZ.E,
            format: PZ.H
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsAutoSprint"),
            checked: Wr.autoSprint,
            onClick: rr => {
              (0, Sr.m)({
                autoSprint: rr
              })
            },
            circleInfoText: rr("controller:settingsAutoSprintInfo")
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsSneak"),
            options: PZ.Cb,
            value: Wr.sneakMode,
            onChange: rr => {
              (0, Sr.m)({
                sneakMode: rr
              })
            }
          }), (0, Ir.jsx)(jZ, {
            text: rr("controller:settingsButtons")
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsPromptFamily"),
            options: PZ.nb,
            value: Wr.promptFamily,
            onChange: rr => {
              (0, Sr.m)({
                promptFamily: rr
              })
            }
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsHideButtonHints"),
            checked: Wr.hideButtonHints,
            onClick: rr => {
              (0, Sr.m)({
                hideButtonHints: rr
              })
            }
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsVibration"),
            checked: Wr.vibration,
            onClick: rr => {
              (0, Sr.m)({
                vibration: rr
              }), rr && gx("preview")
            }
          }), (0, Ir.jsx)(Wd, {
            settingKey: "cursorSpeed",
            label: rr("controller:settingsCursorSpeed"),
            range: PZ.B,
            format: PZ.O
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsCursorMagnetism"),
            checked: Wr.cursorMagnetism,
            onClick: rr => {
              (0, Sr.m)({
                cursorMagnetism: rr
              })
            }
          }), (0, Ir.jsx)(sZ.b, {
            label: rr("controller:settingsMenuBackToCategories"),
            checked: Wr.menuBackToCategories,
            onClick: rr => {
              (0, Sr.m)({
                menuBackToCategories: rr
              })
            }
          }), (0, Ir.jsx)(zd, {
            layoutSetting: (0, Ir.jsxs)(Ir.Fragment, {
              children: [Xr.e.map((or => (0, Ir.jsx)(sZ.b, {
                label: rr(PZ._[or]),
                checked: (0, Xr.A)(or, Wr),
                onClick: rr => {
                  mr(!(0, Xr.N)(or, rr))
                }
              }, or))), or && (0, Ir.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: rr("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ir.jsx)(nd, {}), (0, Ir.jsx)(jZ, {
            text: rr("controller:settingsAlternatives")
          }), (0, Ir.jsx)("div", {
            className: "ControllerSettingsHint",
            children: rr("controller:settingsAlternativesHint")
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsMenuNavigation"),
            hint: rr("controller:settingsMenuNavigationHint"),
            options: PZ.jb,
            value: Wr.menuNavigation,
            onChange: rr => {
              (0, Sr.m)({
                menuNavigation: rr
              })
            }
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsInventoryNavigation"),
            hint: rr("controller:settingsInventoryNavigationHint"),
            options: PZ.W,
            value: Wr.inventoryNavigation,
            onChange: rr => {
              (0, Sr.m)({
                inventoryNavigation: rr
              })
            }
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsQuickChat"),
            hint: rr("controller:settingsQuickChatHint"),
            options: PZ.rb,
            value: Wr.quickChat,
            onChange: rr => {
              (0, Sr.m)({
                quickChat: rr
              })
            }
          }), (0, Ir.jsx)(rd, {
            label: rr("controller:settingsLeaderboardButton"),
            hint: rr("controller:settingsLeaderboardButtonHint"),
            options: PZ.cb,
            value: Wr.leaderboardButton,
            onChange: rr => {
              (0, Sr.m)({
                leaderboardButton: rr
              })
            }
          }), (0, Ir.jsx)(jZ, {
            text: rr("controller:settingsTester")
          }), (0, Ir.jsx)(Ld, {})]
        })
      }));
    (0, xr.b)(mr);
    for (const fd of (0, Vr.o)()) fd.connected ? Zr.f.handleConnectionEvent(fd) : Zr.f.handleDisconnectionEvent(fd);
    const Qd = () => null !== Zr.f.getActivePad(),
      Fd = () => xo.getState(),
      Cd = () => xo.isSteppingSlots(),
      Ad = (rr, Wr) => {
        const or = ox.getFocused();
        ox.isActive() && or && rr.contains(or) && ox.setFocus(Wr, {
          scroll: !1
        })
      }
  },
  10637: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      f: () => gr
    });
    var mr = or(1705),
      xr = or(1701);
    const Vr = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Zr = "28de",
      dr = new Set(["1205"]),
      Rr = (rr, Wr) => {
        const or = (0, mr.e)(rr);
        if ((null === or || void 0 === or ? void 0 : or.vendor) === Zr) return dr.has(or.product) ? "steamdeck" : "xbox";
        if (or && Vr[or.vendor]) return Vr[or.vendor];
        if ((0, xr.b)(rr)) return "nintendo";
        const Rr = `${rr} ${null!==Wr&&void 0!==Wr?Wr:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Rr) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Rr) ? "nintendo" : /steam deck/.test(Rr) ? "steamdeck" : "xbox"
      },
      gr = rr => {
        var Wr;
        return (null === (Wr = (0, mr.e)(rr)) || void 0 === Wr ? void 0 : Wr.vendor) === Zr
      }
  },
  10688: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr,
      c: () => dr
    });
    var mr = or(10631);
    const xr = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Vr = new Set(["capture", "gameplay"]),
      Zr = ["Up", "Down", "Left", "Right"],
      dr = rr => Zr.includes(rr),
      Rr = .25;
    const gr = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(mr.T).fill(!1), this.previousHeld = new Array(mr.T).fill(!1), this.consumedButtons = new Array(mr.T).fill(!1), this.suppressedReleases = new Array(mr.T).fill(!1), this.wakeOwned = new Array(mr.T).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, mr.v)()
      }
      register(rr) {
        return this.consumers.has(rr.name) && console.warn(`Controller consumer "${rr.name}" registered twice; the newer one replaces it.`), this.consumers.set(rr.name, rr), () => {
          var Wr;
          this.consumers.get(rr.name) === rr && (this.activeName === rr.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Wr = this.peek) || void 0 === Wr ? void 0 : Wr.over) === rr.name && (this.peek = null), this.consumers.delete(rr.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(rr) {
        return this.held[(0, mr.m)(rr)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(mr.T).fill(!1), this.previousHeld = new Array(mr.T).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, mr.v)()
      }
      dispatch(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = rr, this.previousHeld = this.held, this.held = (0, mr.q)(rr.values, this.previousHeld);
        for (let Vr = 0; Vr < mr.T; Vr++) this.suppressedReleases[Vr] = !this.held[Vr] && this.consumedButtons[Vr], this.held[Vr] || (this.consumedButtons[Vr] = !1), this.wakeOwned[Vr] && (this.held[Vr] ? (this.consumedButtons[Vr] = !0, this.wakeOwned[Vr] = !1) : rr.values[Vr] < mr.R && (this.wakeOwned[Vr] = !1));
        Math.hypot(rr.leftStick.x, rr.leftStick.y) < Rr && (this.leftStickConsumed = !1), Math.hypot(rr.rightStick.x, rr.rightStick.y) < Rr && (this.rightStickConsumed = !1);
        const xr = this.pickActive();
        if ((null === xr || void 0 === xr ? void 0 : xr.name) !== this.activeName) {
          var Zr, dr, gr, Xr, nr, Sr;
          const rr = this.activeName,
            Wr = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            or = null !== (Zr = null === xr || void 0 === xr || null === (dr = xr.peek) || void 0 === dr ? void 0 : dr.call(xr)) && void 0 !== Zr ? Zr : null,
            Vr = null === rr && !!or && !(null === (gr = this.consumers.get(or.over)) || void 0 === gr || !gr.onPeekFrame),
            Rr = or && (or.over === rr || Vr) ? or : null,
            Er = null !== this.peek && this.peek.over === (null === xr || void 0 === xr ? void 0 : xr.name) ? this.peek : null;
          this.deactivateCurrent(null !== Rr, null !== Er), this.activeName = null !== (Xr = null === xr || void 0 === xr ? void 0 : xr.name) && void 0 !== Xr ? Xr : null, null === rr || this.handOffPending || this.consumeAllHeld();
          const Br = null === (nr = null !== Rr && void 0 !== Rr ? Rr : Er) || void 0 === nr ? void 0 : nr.stick;
          "left" === Br && Wr.left ? this.leftStickConsumed = !1 : "right" === Br && Wr.right && (this.rightStickConsumed = !1), this.peek = Rr, xr || null === rr ? xr && (null === (Sr = this.idleResume) || void 0 === Sr ? void 0 : Sr.name) === xr.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: rr,
            left: Wr.left && this.leftStickConsumed,
            right: Wr.right && this.rightStickConsumed
          }, xr && (this.idleResume = null);
          for (let xr = 0; xr < mr.T; xr++) this.previousHeld[xr] && !this.held[xr] && (this.suppressedReleases[xr] = !0)
        }
        var Er, Br;
        (this.handOffPending = !1, xr) && (or && !Vr.has(xr.name) && this.consumeWakePress(xr), xr.onFrame(this.buildInput(rr, Wr, or)), this.peek && (null === (Er = this.consumers.get(this.peek.over)) || void 0 === Er || null === (Br = Er.onPeekFrame) || void 0 === Br || Br.call(Er, this.buildInput(rr, Wr, !1, this.peek.stick))))
      }
      consumeWakePress(rr) {
        for (let xr = 0; xr < mr.T; xr++) {
          var Wr, or;
          const Vr = mr.X[xr];
          (null !== (Wr = null === (or = rr.wakePressActs) || void 0 === or ? void 0 : or.call(rr, Vr)) && void 0 !== Wr ? Wr : Zr.includes(Vr)) || (this.held[xr] ? this.consumedButtons[xr] = !0 : this.lastFrame.values[xr] >= mr.O && (this.wakeOwned[xr] = !0))
        }
      }
      pickActive() {
        for (const rr of xr) {
          const Wr = this.consumers.get(rr);
          if (Wr && Wr.isActive()) return Wr
        }
        return null
      }
      deactivateCurrent() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var or, mr, xr, Vr;
        this.activeName && (null === (or = this.consumers.get(this.activeName)) || void 0 === or || null === (mr = or.onDeactivate) || void 0 === mr || mr.call(or, rr));
        this.peek && !Wr && (null === (xr = this.consumers.get(this.peek.over)) || void 0 === xr || null === (Vr = xr.onDeactivate) || void 0 === Vr || Vr.call(xr, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let xr = 0; xr < mr.T; xr++) this.held[xr] && (this.consumedButtons[xr] = !0);
        const {
          leftStick: Wr,
          rightStick: or
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== rr && (this.leftStickConsumed || Math.hypot(Wr.x, Wr.y) >= Rr), this.rightStickConsumed = "right" !== rr && (this.rightStickConsumed || Math.hypot(or.x, or.y) >= Rr)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(rr) {
        const Wr = (0, mr.m)(rr);
        this.held[Wr] && (this.consumedButtons[Wr] = !0)
      }
      buildInput(rr, Wr, or, xr) {
        const Vr = this.held,
          Zr = this.previousHeld,
          dr = xr ? new Array(mr.T).fill(!0) : [...this.consumedButtons],
          Rr = xr ? dr : [...this.suppressedReleases],
          gr = !this.leftStickConsumed && (!xr || "left" === xr),
          Xr = !this.rightStickConsumed && (!xr || "right" === xr);
        return {
          frame: rr,
          dtMs: Wr,
          isHeld: rr => {
            const Wr = (0, mr.m)(rr);
            return Vr[Wr] && !dr[Wr]
          },
          wasPressed: rr => {
            const Wr = (0, mr.m)(rr);
            return Vr[Wr] && !Zr[Wr] && !dr[Wr]
          },
          wasReleased: rr => {
            const Wr = (0, mr.m)(rr);
            return !Vr[Wr] && Zr[Wr] && !Rr[Wr]
          },
          value: Wr => {
            const or = (0, mr.m)(Wr);
            return dr[or] ? 0 : rr.values[or]
          },
          leftStick: gr ? rr.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Xr ? rr.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: or
        }
      }
    }
  },
  10671: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Sr.e,
      d: () => Sr.i,
      h: () => Ar,
      l: () => fr,
      m: () => wr,
      n: () => Or
    });
    var mr = or(68),
      xr = or(1022),
      Vr = or(25),
      Zr = or(1725),
      dr = or(37),
      Rr = or(10674),
      gr = or(10631),
      Xr = or(10662),
      nr = or(10627),
      Sr = or(2319),
      Er = or(10681);
    const Br = {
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
      Nr = "controllerSettings",
      Ur = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      zr = ["auto", ...Rr.d],
      Dr = rr => Wr => "number" === typeof Wr && Number.isFinite(Wr) ? (0, Er.y)(Wr, rr) : void 0,
      pr = rr => "boolean" === typeof rr ? rr : void 0,
      Kr = rr => Wr => (0, xr.h)(rr, Wr) ? Wr : void 0,
      Lr = {
        lookSensitivityX: Dr(Er.yb),
        lookSensitivityY: Dr(Er.yb),
        aimLookSensitivity: Dr(Er.p),
        invertLookX: pr,
        invertLookY: pr,
        lookCurve: Kr(gr.L),
        lookDeadzone: Dr(Er.E),
        moveDeadzone: Dr(Er.E),
        swapSticks: pr,
        autoSprint: pr,
        sneakMode: Kr(["toggle", "hold"]),
        tapHoldTime: Kr(["short", "medium", "long"]),
        attackMode: Kr(["hold", "toggle"]),
        promptFamily: Kr(zr),
        hideButtonHints: pr,
        vibration: pr,
        cursorSpeed: Dr(Er.B),
        cursorMagnetism: pr,
        buttonRepeat: Kr(gr.o),
        largePointer: pr,
        menuBackToCategories: pr,
        swapConfirmBack: pr,
        menuNavigation: Kr(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Kr(["hybrid", "slot", "cursor"]),
        quickChat: Kr(["wheel", "off"]),
        leaderboardButton: Kr(["shop", "leaderboard"]),
        gyroAiming: pr,
        gyroSensitivity: Dr(Er.T),
        gyroActivation: Kr(["always", "aiming", "button"]),
        gyroButton: Kr(gr.X),
        emoteButton: Kr(["tapHold", "wheel"])
      },
      lr = [{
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
      Qr = rr => {
        const Wr = {};
        if ("object" !== typeof rr || null === rr) return Wr;
        for (const [or, mr] of Object.entries(rr)) Object.prototype.hasOwnProperty.call(Xr.g, or) && (0, xr.h)(gr.X, mr) && (Wr[or] = mr);
        return Wr
      },
      Fr = rr => {
        const Wr = {};
        for (const or of Object.keys(Br))("bindings" === or ? Object.keys(rr.bindings).length > 0 : rr[or] !== Br[or]) && (Wr[or] = rr[or]);
        0 !== Object.keys(Wr).length ? dr.g.setItem(Nr, Wr) : dr.g.removeItem(Nr)
      };
    let ar = (() => {
        const rr = dr.g.getItem(Nr),
          Wr = (rr => {
            const Wr = "object" === typeof rr && null !== rr ? rr : {},
              or = {
                ...Br,
                bindings: Qr(Wr.bindings)
              };
            for (const xr of Object.keys(Lr)) {
              const rr = Lr[xr](Wr[xr]);
              void 0 !== rr && (or[xr] = rr)
            }
            const mr = Object.keys(Wr).filter((rr => !!Object.prototype.hasOwnProperty.call(Br, rr) && ("bindings" === rr ? "object" !== typeof Wr.bindings || null === Wr.bindings || Object.keys(Wr.bindings).length !== Object.keys(or.bindings).length : or[rr] !== Wr[rr])));
            return mr.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${mr.join(", ")}`), or
          })(rr);
        return null !== rr && void 0 !== rr && Fr(Wr), Wr
      })(),
      Cr = {
        ...ar,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const rr = {},
            Wr = new URLSearchParams(window.location.search);
          for (const {
              param: or,
              key: mr
            }
            of lr) {
            const xr = Lr[mr](Wr.get(or));
            void 0 !== xr && (rr[mr] = xr)
          }
          return rr
        })()
      };
    const Ar = () => Cr,
      fr = () => {
        var rr, Wr;
        const or = Ar().promptFamily;
        return "auto" !== or ? or : null !== (rr = null === (Wr = nr.f.getActivePad()) || void 0 === Wr ? void 0 : Wr.family) && void 0 !== rr ? rr : "xbox"
      },
      wr = rr => {
        const Wr = Cr;
        ar = {
          ...ar,
          ...rr
        }, Fr(ar), Cr = {
          ...Cr,
          ...rr
        }, (rr => {
          Vr.l.Un(Sr.i, Cr), Ur.some((Wr => rr[Wr] !== Cr[Wr])) && Vr.l.Un(Sr.e, Cr)
        })(Wr)
      },
      Or = () => {
        const [rr, Wr] = (0, mr.useState)(Cr);
        return (0, Zr.e)(Sr.i, Wr), rr
      }
  },
  11166: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      xr = rr => mr.has(rr)
  },
  10627: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr.d,
      f: () => Ur
    });
    var mr = or(10631),
      xr = or(10637);
    const Vr = .1,
      Zr = .3;
    class dr {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(rr, Wr) {
        const or = null === this.lastMs ? 0 : Math.min(Math.max(0, Wr - this.lastMs), 100);
        this.lastMs = Wr;
        const mr = Math.hypot(rr.x, rr.y);
        if (mr >= Zr) return this.anchor = null, void(this.returning = !0);
        mr >= Vr || (this.returning = !1);
        const xr = this.anchor;
        if (!xr || Math.hypot(rr.x - xr.x, rr.y - xr.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: rr.x,
          y: rr.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += or, this.steadyMs < 1e3) return;
        const dr = Math.max(mr, Math.hypot(xr.x, xr.y));
        dr < Vr ? this.deadzone = 0 : this.returning && (this.deadzone = dr + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(rr) {
        return Math.hypot(rr.x, rr.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : rr
      }
    }
    var Rr = or(10645),
      gr = or(1695),
      Xr = or(1701),
      nr = or(10650),
      Sr = or(2319);
    const Er = Zr,
      Br = rr => {
        const Wr = new Array(mr.T).fill(0);
        for (let or = 0; or < mr.T && or < rr.buttons.length; or++) {
          const xr = rr.buttons[or];
          Wr[or] = xr.pressed && !(0, mr.K)(or) ? Math.max(xr.value, mr.y) : xr.value
        }
        return Wr
      },
      Nr = (rr, Wr) => {
        var or, mr;
        return {
          x: null !== (or = rr.axes[Wr]) && void 0 !== or ? or : 0,
          y: null !== (mr = rr.axes[Wr + 1]) && void 0 !== mr ? mr : 0
        }
      };
    const Ur = new class {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rr.d;
        this.readGamepads = rr, this.requireTrustedPads = Wr, this.nativeReader = or, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = rr => {
          rr.isTrusted && this.trustedIndices.add(rr.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = rr => {
          this.trustedIndices.delete(rr.gamepad.index)
        }, this.yn = rr => {
          if (this.rafId = 0, !this.running) return;
          const Wr = 0 === this.lastTimestampMs ? 16 : Math.min(100, rr - this.lastTimestampMs);
          this.lastTimestampMs = rr;
          try {
            this.poll(rr, Wr)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.yn))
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
      onFrame(rr) {
        return this.frameListeners.add(rr), () => {
          this.frameListeners.delete(rr)
        }
      }
      onActivePadChanged(rr) {
        return this.connectionListeners.add(rr), () => {
          this.connectionListeners.delete(rr)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(rr) {
        return this.connectedListeners.add(rr), () => {
          this.connectedListeners.delete(rr)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const rr = this.readPads()[this.activeInfo.index],
          Wr = rr ? this.readPad(rr) : null;
        return Wr && Wr.id === this.activeInfo.id ? rr : null
      }
      poll(rr, Wr) {
        var or, xr;
        const Vr = this.readPads();
        let Zr = null,
          Rr = !1;
        const gr = [],
          Xr = Math.max(Vr.length, this.slots.length);
        for (let pr = 0; pr < Xr; pr++) {
          var nr;
          const Wr = pr < Vr.length ? Vr[pr] : null,
            or = Wr ? this.readPad(Wr) : null;
          if (!or || !or.connected || !this.isUsable(or)) {
            this.slots[pr] = null;
            continue
          }
          let xr = this.slots[pr];
          xr && xr.id === or.id || (xr = {
            id: or.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new dr,
            rightRest: new dr
          }, this.slots[pr] = xr);
          const Xr = Nr(or, 0),
            Sr = Nr(or, 2);
          !xr.leftSettled && Math.hypot(Xr.x, Xr.y) < Er && (xr.leftSettled = !0), !xr.rightSettled && Math.hypot(Sr.x, Sr.y) < Er && (xr.rightSettled = !0), xr.leftRest.observe(Xr, rr), xr.rightRest.observe(Sr, rr);
          const Ur = Br(or),
            zr = (0, mr.q)(Ur, xr.held),
            Dr = xr.held,
            Kr = zr.map(((rr, Wr) => rr && !Dr[Wr]));
          xr.held = zr;
          const Lr = {
            pad: or,
            slot: xr,
            values: Ur
          };
          pr === (null === (nr = this.activeInfo) || void 0 === nr ? void 0 : nr.index) && or.id === this.activeInfo.id ? (Zr = Lr, Rr = Kr.includes(!0)) : Kr.includes(!0) && gr.push({
            polled: Lr,
            rose: Kr
          })
        }
        const Sr = this.slots.some((rr => null !== rr));
        if (Sr !== this.anyPadConnected) {
          this.anyPadConnected = Sr;
          for (const rr of this.connectedListeners) rr()
        }
        const Ur = null !== (or = null === (xr = Zr) || void 0 === xr ? void 0 : xr.slot.held) && void 0 !== or ? or : [],
          zr = Rr ? void 0 : gr.find((rr => {
            let {
              rose: Wr
            } = rr;
            return Wr.some(((rr, Wr) => rr && !Ur[Wr]))
          }));
        if (zr ? (Zr = zr.polled, this.setActive(zr.polled.pad)) : this.activeInfo && !Zr && this.setActive(null), !Zr || !this.activeInfo) return;
        const Dr = ((rr, Wr) => {
          let {
            pad: or,
            slot: xr,
            values: Vr
          } = rr;
          const Zr = (0, mr.v)(Wr);
          return Zr.values = Vr, xr.leftSettled && (Zr.leftStick = xr.leftRest.apply(Nr(or, 0))), xr.rightSettled && (Zr.rightStick = xr.rightRest.apply(Nr(or, 2))), Zr
        })(Zr, rr);
        for (const mr of this.frameListeners) mr(Dr, Wr, this.activeInfo)
      }
      readPad(rr) {
        const Wr = this.readSnapshot(rr);
        return Wr && (0, Xr.d)(Wr) ? (0, nr.e)(Wr) : Wr
      }
      readSnapshot(rr) {
        if (this.nativeReader) try {
          return this.nativeReader(rr)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Rr.i)(rr)
      }
      isUsable(rr) {
        return !(0, gr.h)(rr.id) && ("standard" !== rr.mapping ? (this.warnedNonStandardIds.has(rr.id) || (this.warnedNonStandardIds.add(rr.id), console.warn(`Controller "${rr.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(rr.index))
      }
      setActive(rr) {
        this.activeInfo = rr ? {
          index: rr.index,
          id: rr.id,
          family: (0, xr.e)(rr.id, rr.vendorName)
        } : null;
        for (const Wr of this.connectionListeners) Wr(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (rr) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", rr)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.yn))
      }
    }(Rr.e, !0);
    Ur.listenForConnections()
  },
  11178: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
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
  11277: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      c: () => dr
    });
    var mr = or(25),
      xr = or(11270);
    let Vr = !1;
    const Zr = () => Vr,
      dr = rr => {
        rr !== Vr && (Vr = rr, mr.l.Un(xr.k, Vr))
      }
  },
  11272: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Rr
    });
    var mr = or(25),
      xr = or(11270);
    let Vr = null,
      Zr = 0;
    const dr = () => Vr,
      Rr = rr => {
        null === rr && null === Vr || (Vr = null === rr ? null : {
          id: ++Zr,
          holdMs: rr
        }, mr.l.Un(xr.n, Vr))
      }
  },
  11284: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      f: () => dr
    });
    var mr = or(25),
      xr = or(11270);
    let Vr = !1;
    const Zr = () => Vr,
      dr = rr => {
        rr !== Vr && (Vr = rr, mr.l.Un(xr.q, Vr))
      }
  },
  11363: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr,
      c: () => dr
    });
    var mr = or(25),
      xr = or(11270);
    let Vr = !1;
    const Zr = () => Vr,
      dr = rr => {
        rr !== Vr && (Vr = rr, mr.l.Un(xr.t, Vr))
      }
  },
  11218: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    class mr {
      constructor() {
        this.downAtMs = null
      }
      update(rr, Wr, or, mr) {
        if (rr) return this.downAtMs = or, null;
        if (null === this.downAtMs) return null;
        const xr = or - this.downAtMs >= mr;
        return Wr ? xr ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, xr ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10705: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      d: () => Sr,
      f: () => dr,
      j: () => pr,
      k: () => Dr
    });
    var mr = or(37),
      xr = or(10674),
      Vr = or(10631);
    const Zr = (() => {
        try {
          return or(10707)
        } catch {
          return null
        }
      })(),
      dr = [...Vr.X, "LeftStick", "RightStick"],
      Rr = new Map,
      gr = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Xr = (new Set(Object.values(gr)), {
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
      nr = (rr, Wr) => {
        var or, mr;
        return null !== (or = null === (mr = Xr[gr[rr]]) || void 0 === mr ? void 0 : mr[Wr]) && void 0 !== or ? or : 1
      },
      Sr = (rr, Wr) => {
        const or = `./${gr[rr]}/${Wr}.svg`;
        let mr = Rr.get(or);
        return void 0 === mr && (mr = Zr ? Zr(or) : "", Rr.set(or, mr)), mr
      },
      Er = new Set,
      Br = [],
      Nr = rr => {
        if (!Er.has(rr)) {
          Er.add(rr);
          for (const Wr of dr) {
            const or = Sr(rr, Wr);
            if (or) {
              const rr = new Image;
              rr.crossOrigin = "anonymous", rr.src = or, Br.push(rr)
            }
          }
        }
      },
      Ur = "controllerGlyphFamily";
    let zr = null;
    const Dr = rr => {
        rr !== zr && (zr = rr, mr.g.setItem(Ur, rr), Nr(rr))
      },
      pr = () => {
        const rr = mr.g.getItem(Ur);
        (0, xr.f)(rr) && rr !== zr && (zr = rr, Nr(rr))
      }
  },
  11387: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => er,
      f: () => Ir
    });
    var mr = or(68),
      xr = or(25),
      Vr = or(1725),
      Zr = or(10658),
      dr = or(10627),
      Rr = or(10688),
      gr = or(10671);
    const Xr = {
        x: 0,
        y: 0,
        z: 0
      },
      nr = Math.PI / 180,
      Sr = rr => Math.hypot(rr.x, rr.y, rr.z),
      Er = (rr, Wr) => ({
        x: rr.x * Wr,
        y: rr.y * Wr,
        z: rr.z * Wr
      }),
      Br = (rr, Wr) => ({
        x: rr.x + Wr.x,
        y: rr.y + Wr.y,
        z: rr.z + Wr.z
      }),
      Nr = (rr, Wr) => ({
        x: rr.x - Wr.x,
        y: rr.y - Wr.y,
        z: rr.z - Wr.z
      }),
      Ur = rr => {
        const Wr = Sr(rr);
        return 0 === Wr ? Xr : Er(rr, 1 / Wr)
      },
      zr = rr => ({
        min: {
          ...rr
        },
        max: {
          ...rr
        }
      }),
      Dr = (rr, Wr) => ({
        min: {
          x: Math.min(rr.min.x, Wr.x),
          y: Math.min(rr.min.y, Wr.y),
          z: Math.min(rr.min.z, Wr.z)
        },
        max: {
          x: Math.max(rr.max.x, Wr.x),
          y: Math.max(rr.max.y, Wr.y),
          z: Math.max(rr.max.z, Wr.z)
        }
      }),
      pr = (rr, Wr) => rr.max.x - rr.min.x <= Wr && rr.max.y - rr.min.y <= Wr && rr.max.z - rr.min.z <= Wr;
    class Kr {
      constructor() {
        this.bias = Xr, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Xr, this.windowSec = 0
      }
      update(rr) {
        const Wr = this.gyroRange ? Dr(this.gyroRange, rr.gyro) : zr(rr.gyro),
          or = rr.accel ? this.accelRange ? Dr(this.accelRange, rr.accel) : zr(rr.accel) : null;
        if (!pr(Wr, 1) || or && !pr(or, .01)) return void this.restartWindow(rr);
        if (this.gyroRange = Wr, this.accelRange = or, this.sum = Br(this.sum, Er(rr.gyro, rr.dtSec)), this.windowSec += rr.dtSec, this.windowSec < 1) return;
        const mr = Er(this.sum, 1 / this.windowSec);
        if (Sr(mr) > 5) return;
        const xr = Nr(mr, this.bias);
        let Vr = 0;
        !this.calibrated || this.windowSec >= 3 ? Vr = 1 : Sr(xr) <= 1 && (Vr = Math.min(1, rr.dtSec / 1)), this.bias = Br(this.bias, Er(xr, Vr)), this.calibrated = this.calibrated || Vr > 0
      }
      correct(rr) {
        return Nr(rr, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Xr, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Xr, this.windowSec = 0
      }
      restartWindow(rr) {
        this.gyroRange = zr(rr.gyro), this.accelRange = rr.accel ? zr(rr.accel) : null, this.sum = Xr, this.windowSec = 0
      }
    }
    class Lr {
      constructor() {
        this.down = null
      }
      update(rr, Wr, or) {
        const mr = Ur(Er(Wr, -1));
        if (!this.down) return this.down = mr, mr;
        const xr = Er(rr, nr * or),
          Vr = this.down,
          Zr = {
            x: Vr.x - (xr.y * Vr.z - xr.z * Vr.y),
            y: Vr.y - (xr.z * Vr.x - xr.x * Vr.z),
            z: Vr.z - (xr.x * Vr.y - xr.y * Vr.x)
          },
          dr = 0 === Sr(mr) ? 0 : Math.min(1, or / .25);
        var Rr, gr;
        return this.down = Ur((gr = dr, Br(Rr = Zr, Er(Nr(mr, Rr), gr)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class lr {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(rr, Wr, or) {
        const mr = Math.hypot(rr, Wr),
          xr = Math.max(0, Math.min(1, (mr - 2) / 2)),
          Vr = {
            yaw: rr * (1 - xr),
            pitch: Wr * (1 - xr),
            dtSec: or
          };
        for (this.entries.push(Vr), this.windowSec += or; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Zr = 0,
          dr = 0;
        for (const gr of this.entries) Zr += gr.yaw * gr.dtSec, dr += gr.pitch * gr.dtSec;
        const Rr = this.windowSec > 0 ? {
          yaw: Zr / this.windowSec,
          pitch: dr / this.windowSec
        } : {
          yaw: Vr.yaw,
          pitch: Vr.pitch
        };
        return {
          yaw: rr * xr + Rr.yaw,
          pitch: Wr * xr + Rr.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Qr {
      constructor() {
        this.calibrator = new Kr, this.gravity = new Lr, this.smoother = new lr
      }
      process(rr, Wr, or) {
        const mr = Math.max(0, Math.min(.05, Wr));
        this.calibrator.update({
          ...rr,
          dtSec: mr
        });
        const xr = this.calibrator.correct(rr.gyro);
        let Vr = xr.y;
        "player" === or && rr.accel && (Vr = ((rr, Wr) => {
          const or = rr.y * Wr.y + rr.z * Wr.z;
          return -Math.sign(or) * Math.min(1.41 * Math.abs(or), Math.hypot(rr.y, rr.z))
        })(xr, this.gravity.update(xr, rr.accel, mr)));
        const Zr = this.smoother.apply(Vr, xr.x, mr),
          dr = ((rr, Wr) => {
            const or = Math.hypot(rr, Wr);
            if (or >= 1) return {
              yaw: rr,
              pitch: Wr
            };
            const mr = or / 1;
            return {
              yaw: rr * mr,
              pitch: Wr * mr
            }
          })(Zr.yaw, Zr.pitch);
        return {
          yawDeg: dr.yaw * mr,
          pitchDeg: dr.pitch * mr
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
    const Fr = (rr, Wr) => {
      var or, mr, xr;
      const Vr = Wr * nr,
        Zr = null !== (or = rr.beta) && void 0 !== or ? or : 0,
        dr = null !== (mr = rr.gamma) && void 0 !== mr ? mr : 0;
      return {
        x: Zr * Math.cos(Vr) - dr * Math.sin(Vr),
        y: Zr * Math.sin(Vr) + dr * Math.cos(Vr),
        z: null !== (xr = rr.alpha) && void 0 !== xr ? xr : 0
      }
    };
    var ar = or(11395);
    class Cr {
      constructor(rr, Wr, or) {
        this.hid = rr, this.sink = Wr, this.onControllersChanged = or, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = rr => {
          this.openController(rr.device).catch((rr => {
            console.warn("Could not open motion controller", rr)
          }))
        }, this.onDisconnect = rr => {
          this.opening.has(rr.device) && this.disconnectedWhileOpening.add(rr.device);
          const Wr = this.controllers.get(rr.device);
          Wr && (this.forget(Wr), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const rr = await this.hid.getDevices();
        for (const Wr of rr) await this.openController(Wr).catch((rr => {
          console.warn("Could not open motion controller", rr)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const rr of [...this.controllers.values()]) this.forget(rr);
        this.onControllersChanged()
      }
      async request() {
        const rr = await this.hid.requestDevice({
          filters: ar.l
        });
        let Wr = 0;
        for (const or of rr) await this.openController(or).catch((rr => {
          console.warn("Could not open motion controller", rr), Wr++
        }));
        return Wr
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((rr => null !== (0, ar.f)(rr.vendorId, rr.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((rr => rr.kind))
      }
      forget(rr) {
        rr.device.removeEventListener("inputreport", rr.onReport), this.controllers.get(rr.device) === rr && this.controllers.delete(rr.device)
      }
      async openController(rr) {
        const Wr = (0, ar.f)(rr.vendorId, rr.productId);
        if (!Wr || !this.running || this.controllers.has(rr) || this.opening.has(rr)) return;
        this.opening.add(rr);
        let or = !1;
        try {
          rr.opened || await rr.open()
        } finally {
          this.opening.delete(rr), or = this.disconnectedWhileOpening.delete(rr)
        }
        if (or) return void rr.close().catch((rr => {
          console.debug("Could not close an unplugged motion controller", rr)
        }));
        if (!this.running) return;
        const mr = {
          device: rr,
          kind: Wr,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: rr => {
            this.onReport(mr, rr)
          }
        };
        this.controllers.set(rr, mr), rr.addEventListener("inputreport", mr.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(mr)
        } catch (xr) {
          console.warn(`Could not turn on motion for ${Wr}`, xr), this.controllers.get(rr) === mr && (this.forget(mr), this.onControllersChanged())
        }
      }
      async enableMotion(rr) {
        let {
          device: Wr,
          kind: or
        } = rr;
        if ((0, ar.i)(or))
          for (const mr of ar.w[or]) await Wr.receiveFeatureReport(mr).catch((rr => {
            console.debug(`Motion controller feature report ${mr} unavailable`, rr)
          }));
        else
          for (let mr = 0; mr < 2; mr++)
            for (const {
                subcommand: rr,
                args: or
              }
              of ar.y) await Wr.sendReport(ar.z, (0, ar.d)(this.switchPacketCounter++, rr, or)), await new Promise((rr => {
              setTimeout(rr, 60)
            }))
      }
      onReport(rr, Wr) {
        const or = (0, ar.q)(rr.kind, Wr.reportId, Wr.data, rr.device.productId);
        if (!or) return;
        const mr = null === rr.lastEventMs ? 0 : (Wr.timeStamp - rr.lastEventMs) / 1e3;
        rr.lastEventMs = Wr.timeStamp;
        let xr = or.dtSec;
        if (null !== xr && mr > 0 && (xr = Math.max(.001, Math.min(.017, mr / or.readings.length))), null === xr && null !== or.sensorClock && (0, ar.i)(rr.kind)) {
          const Wr = (0, ar.s)(rr.kind, rr.lastClock, or.sensorClock);
          rr.lastClock = or.sensorClock, xr = 0 === Wr ? null : Wr
        }
        if (rr.lastReadingMs = Wr.timeStamp, this.isPreferred(rr, Wr.timeStamp))
          for (const Zr of or.readings) {
            var Vr;
            this.sink(Zr, null !== (Vr = xr) && void 0 !== Vr ? Vr : mr, `hid${rr.openedOrder}`)
          }
      }
      isPreferred(rr, Wr) {
        const or = rr => 1e6 * ar.p[rr.kind] + rr.openedOrder;
        for (const mr of this.controllers.values())
          if (mr !== rr && Wr - mr.lastReadingMs < 500 && or(mr) < or(rr)) return !1;
        return !0
      }
    }
    var Ar = or(103);
    const fr = () => DeviceMotionEvent,
      wr = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Ar.isMobile)(),
      Or = () => {
        var rr;
        const Wr = null === (rr = window.screen.orientation) || void 0 === rr ? void 0 : rr.angle;
        return "number" === typeof Wr ? Wr : "number" === typeof window.orientation ? window.orientation : 0
      };
    class kr {
      constructor(rr, Wr) {
        this.sink = rr, this.onStateChanged = Wr, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((rr => {
            console.warn("Could not enable the motion sensor", rr)
          }))
        }, this.onMotion = rr => {
          const Wr = rr.rotationRate;
          if (!Wr || null === Wr.alpha && null === Wr.beta && null === Wr.gamma) return;
          const or = null === this.lastEventMs ? 0 : (rr.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = rr.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Fr(Wr, Or()),
            accel: null
          }, or, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof fr().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const rr = fr().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof rr) return void this.listen();
        let Wr;
        this.disarmGestureRequest();
        try {
          Wr = await rr.call(DeviceMotionEvent)
        } catch (or) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), or
        }
        this.wanted && ("granted" === Wr ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(rr) {
        this.state !== rr && (this.state = rr, this.onStateChanged())
      }
    }
    const hr = "controllerGyroStatusChanged",
      cr = {
        mJ: 0,
        RJ: 0
      },
      br = rr => {
        var Wr, or;
        return "undefined" === typeof document || (null === (Wr = null === (or = document.featurePolicy) || void 0 === or ? void 0 : or.allowsFeature(rr)) || void 0 === Wr || Wr)
      };
    class Gr {
      constructor() {
        this.processor = new Qr, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = rr => {
          const Wr = rr.gyroAiming && dr.f.hasConnectedPad();
          var or, mr;
          Wr !== this.phoneRunning && (this.phoneRunning = Wr, Wr ? null === (or = this.phone) || void 0 === or || or.start() : null === (mr = this.phone) || void 0 === mr || mr.stop());
          if (rr.gyroAiming !== this.running) {
            var xr, Vr;
            if (this.running = rr.gyroAiming, this.running) null === (xr = this.hid) || void 0 === xr || xr.start().catch((rr => {
              console.warn("Could not open motion controllers", rr)
            }));
            else null === (Vr = this.hid) || void 0 === Vr || Vr.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          xr.l.Un(hr, this.getStatus())
        };
        const rr = (() => {
            var rr;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (rr = navigator.hid) && void 0 !== rr ? rr : null
          })(),
          Wr = br("hid");
        this.hidBlocked = null !== rr && !Wr, this.hid = rr && Wr ? new Cr(rr, ((rr, Wr, or) => {
          this.lastHidReadingMs = performance.now(), this.feed(rr, Wr, "player", or)
        }), this.publishStatus) : null;
        const or = br("accelerometer") && br("gyroscope");
        this.phoneBlocked = wr() && !or, this.phone = wr() && or ? new kr(((rr, Wr, or) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(rr, Wr, "local", or)
        }), this.publishStatus) : null, xr.l.subscribe(gr.d, this.syncWithSettings), dr.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, gr.h)()), this.publishStatus()
        })), this.syncWithSettings((0, gr.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var rr, Wr, or, mr;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (rr = null === (Wr = this.hid) || void 0 === Wr ? void 0 : Wr.getConnectedKinds()) && void 0 !== rr ? rr : [],
          phoneMotion: null !== (or = null === (mr = this.phone) || void 0 === mr ? void 0 : mr.getState()) && void 0 !== or ? or : "off",
          padConnected: dr.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var rr;
        await (null === (rr = this.phone) || void 0 === rr ? void 0 : rr.requestPermission())
      }
      drainLookDelta() {
        const rr = performance.now();
        rr - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = rr;
        const Wr = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const or = (0, gr.h)();
        return or.gyroAiming && (rr => {
          let {
            activation: Wr,
            isHeld: or,
            useButton: mr,
            gyroButton: xr
          } = rr;
          return "always" === Wr || or("aiming" === Wr ? mr : xr)
        })({
          activation: or.gyroActivation,
          isHeld: rr => Rr.b.isButtonHeld(rr),
          useButton: (0, Zr.h)("use"),
          gyroButton: or.gyroButton
        }) ? ((rr, Wr) => ({
          mJ: -rr.yawDeg * Wr * nr,
          RJ: -rr.pitchDeg * Wr * nr
        }))(Wr, or.gyroSensitivity) : cr
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(rr, Wr) {
        this.feed(rr, Wr, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(rr, Wr, or, mr) {
        this.source !== mr && (this.processor.reset(), this.source = mr);
        const xr = this.processor.process(rr, Wr, or);
        this.pendingYawDeg += xr.yawDeg, this.pendingPitchDeg += xr.pitchDeg
      }
    }
    let tr = null;
    const er = () => (tr || (tr = new Gr), tr),
      Ir = () => {
        const [rr, Wr] = (0, mr.useState)((() => er().getStatus()));
        return (0, Vr.e)(hr, Wr), (0, mr.useEffect)((() => {
          Wr(er().getStatus())
        }), []), rr
      }
  },
  11395: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Lr,
      f: () => Rr,
      i: () => mr,
      l: () => dr,
      o: () => gr,
      p: () => Xr,
      q: () => Dr,
      s: () => Ur,
      w: () => Qr,
      y: () => lr,
      z: () => pr
    });
    const mr = rr => "dualShock4" === rr || "dualSense" === rr,
      xr = 1356,
      Vr = 1406,
      Zr = [{
        vendorId: xr,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: xr,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: xr,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: xr,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: xr,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Vr,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Vr,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Vr,
        productId: 8199,
        kind: "joyConRight"
      }],
      dr = Zr.map((rr => {
        let {
          vendorId: Wr,
          productId: or
        } = rr;
        return {
          vendorId: Wr,
          productId: or
        }
      })),
      Rr = (rr, Wr) => {
        var or, mr;
        return null !== (or = null === (mr = Zr.find((or => or.vendorId === rr && or.productId === Wr))) || void 0 === mr ? void 0 : mr.kind) && void 0 !== or ? or : null
      },
      gr = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Xr = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      nr = 2e3 / 32767,
      Sr = 1 / 8192,
      Er = 936 / 13371,
      Br = (rr, Wr, or) => ({
        x: rr.getInt16(Wr, !0) * or,
        y: rr.getInt16(Wr + 2, !0) * or,
        z: rr.getInt16(Wr + 4, !0) * or
      }),
      Nr = rr => 0 === rr.x && 0 === rr.y && 0 === rr.z,
      Ur = (rr, Wr, or) => null === Wr ? null : "dualShock4" === rr ? 16 * (or - Wr & 65535) / 3 / 1e6 : (or - Wr >>> 0) / 3 / 1e6,
      zr = (rr, Wr) => "joyConRight" === Wr ? {
        x: rr.y,
        y: -rr.z,
        z: -rr.x
      } : {
        x: -rr.y,
        y: rr.z,
        z: -rr.x
      },
      Dr = (rr, Wr, or, xr) => mr(rr) ? ((rr, Wr, or, mr) => {
        const xr = ((rr, Wr, or) => "dualShock4" === rr ? 1 === Wr && or >= 63 ? 0 : 17 === Wr && or >= 65 ? 2 : null : 1 === Wr && or >= 62 ? 0 : 49 === Wr && or >= 63 ? 1 : null)(rr, Wr, or.byteLength);
        if (null === xr) return null;
        if (2976 === mr && 1 === Wr && 0 !== (4 & or.getUint8(30))) return null;
        const Vr = xr + ("dualShock4" === rr ? 12 : 15),
          Zr = Br(or, Vr, nr),
          dr = Br(or, Vr + 6, Sr);
        return Nr(Zr) && Nr(dr) ? null : {
          readings: [{
            gyro: Zr,
            accel: dr
          }],
          dtSec: null,
          sensorClock: "dualShock4" === rr ? or.getUint16(xr + 9, !0) : or.getUint32(xr + 27, !0)
        }
      })(rr, Wr, or, xr) : ((rr, Wr, or) => {
        if (48 !== Wr && 49 !== Wr || or.byteLength < 48) return null;
        const mr = [];
        for (let xr = 0; xr < 3; xr++) {
          const Wr = Br(or, 12 + 12 * xr, 244e-6),
            Vr = Br(or, 18 + 12 * xr, Er);
          if (Nr(Vr) && Nr(Wr)) return null;
          mr.push({
            gyro: zr(Vr, rr),
            accel: zr(Wr, rr)
          })
        }
        return {
          readings: mr,
          dtSec: .005,
          sensorClock: null
        }
      })(rr, Wr, or),
      pr = 1,
      Kr = [0, 1, 64, 64, 0, 1, 64, 64],
      Lr = (rr, Wr, or) => new Uint8Array([15 & rr, ...Kr, Wr, ...or]),
      lr = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Qr = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10695: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Gr,
      c: () => qr,
      g: () => lr,
      k: () => Er.k,
      o: () => Ir,
      q: () => er,
      t: () => Qr,
      w: () => vr,
      y: () => Er.r,
      A: () => Er.v,
      D: () => Hr,
      H: () => Er.A,
      J: () => kr
    });
    var mr = or(68),
      xr = or(20),
      Vr = or(25),
      Zr = or(1725),
      dr = or(1432),
      Rr = or(10671),
      gr = or(10697),
      Xr = or(10637),
      nr = or(10627),
      Sr = or(10705),
      Er = or(1667),
      Br = or(10631),
      Nr = or(11166),
      Ur = or(6149),
      zr = or(742);
    class Dr {
      constructor(rr) {
        this.deps = rr, this.pads = new Map
      }
      observe(rr, Wr, or) {
        if (!this.deps.touchOnly) return;
        const mr = this.pads.get(Wr.id);
        "proven" !== mr && or ? (this.pads.set(Wr.id, "proven"), void 0 !== mr && this.deps.onReleased(Wr, rr, rr.timestampMs - mr)) : void 0 === mr && (this.pads.set(Wr.id, rr.timestampMs), this.deps.onHeld(Wr, rr)), this.deps.setMayHide("proven" === this.pads.get(Wr.id))
      }
    }
    const pr = rr => rr.values.flatMap(((rr, Wr) => rr >= Br.O ? [String(Wr)] : [])).join(",") || "none",
      Kr = (rr, Wr, mr, xr, Vr) => {
        const Zr = (0, Er.f)(),
          dr = document.visibilityState,
          Rr = document.hasFocus(),
          gr = "held" === rr ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => or(5303))), Promise.resolve().then((() => or(1452))), Promise.resolve().then((() => or(773)))]).then((or => {
          let [{
            logControllerHudHoldToGtag: Xr
          }, {
            logClientLineFromEveryPage: nr
          }, {
            siteUsed: Sr
          }] = or;
          Xr(rr, Wr.family, null === Vr ? void 0 : Math.round(Vr / 1e3)), nr(gr, Lr(Wr, mr, xr, Vr, Zr, dr, Rr, Sr))
        }), (() => {}))
      },
      Lr = (rr, Wr, or, mr, xr, Vr, Zr, dr) => {
        var Rr;
        const gr = {
          pad_id: rr.id.slice(0, 120),
          pad_family: rr.family,
          pad_mapping: null !== (Rr = null === or || void 0 === or ? void 0 : or.mapping) && void 0 !== Rr ? Rr : "unread",
          pad_axes: or ? String(or.axes.length) : "unread",
          pad_buttons: or ? String(or.buttons.length) : "unread",
          pressed: pr(Wr),
          ms_since_touch: null === xr ? "none" : String(Math.round(Wr.timestampMs - xr)),
          visibility: Vr,
          focused: String(Zr),
          site: dr
        };
        return null !== mr && (gr.held_ms = String(Math.round(mr))), gr
      };
    const lr = rr => !rr.repeat && !(0, Nr.d)(rr.key),
      Qr = "PadHidesCursor";
    let Fr = !1;
    const ar = rr => {
        rr !== Fr && (Fr = rr, document.documentElement.classList.toggle(Qr, rr))
      },
      Cr = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(rr) {
          let Wr = !1,
            or = !1;
          rr.values.forEach(((rr, mr) => {
            const xr = rr >= (this.buttonsDown[mr] ? Br.R : Br.O);
            xr && !this.buttonsDown[mr] && (Wr = !0, or = !0), this.buttonsDown[mr] = xr
          }));
          return [rr.leftStick, rr.rightStick].forEach(((rr, mr) => {
            const xr = this.stickAnchors[mr];
            Math.hypot(rr.x, rr.y) < (xr ? Br.R : .3) ? this.stickAnchors[mr] = null : (!xr || Math.hypot(rr.x - xr.x, rr.y - xr.y) >= .3) && (this.stickAnchors[mr] = {
              x: rr.x,
              y: rr.y
            }, Wr = !0, or ||= !xr)
          })), Wr && (this.lastActivityMs = rr.timestampMs), this.onlyMovedOn = Wr && !or, Wr
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(rr) {
          return !(rr - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((rr => rr)) || this.stickAnchors.some((rr => null !== rr)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((rr => null !== rr))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Ar = (fr = () => nr.f.getActiveGamepad(), new Dr({
        touchOnly: "touchOnly" === (0, zr.e)(),
        setMayHide: Er.t,
        onHeld: (rr, Wr) => {
          Kr("held", rr, Wr, fr(), null)
        },
        onReleased: (rr, Wr, or) => {
          Kr("released", rr, Wr, fr(), or)
        }
      }));
    var fr;
    let wr = null,
      Or = !1;
    const kr = () => Or;
    let hr = null,
      cr = !1,
      br = null;
    const Gr = () => br;
    let tr = !1;
    const er = (rr, Wr) => {
        if (!Cr.observe(rr)) return !1;
        if (Ar.observe(rr, Wr, Cr.isStickOffRest()), tr && Cr.wasOnlyMoveOn() && !(0, Er.k)()) return !1;
        tr = !1, Or = !1;
        const or = !(0, Er.k)();
        return or && (wr = rr, br = !Fr && cr && hr ? {
          ...hr
        } : null), cr = !1, (0, Er.r)("gamepad"), ar(!0), (0, Sr.k)((0, Rr.l)()), or
      },
      Ir = rr => !(0, Er.k)() || rr === wr,
      vr = () => {
        Cr.reset()
      },
      Mr = () => {
        const rr = xr.d.get("activeInputDevice"),
          Wr = "gamepad" === rr ? nr.f.getActivePad() : null;
        return {
          device: rr,
          inGame: (0, dr.x)(),
          padMovesMouse: null !== Wr && (0, Xr.f)(Wr.id)
        }
      },
      Jr = rr => {
        document.pointerLockElement ? hr = null : (hr ??= {
          x: 0,
          y: 0
        }, hr.x = rr.clientX, hr.y = rr.clientY)
      },
      qr = () => {
        const rr = new Ur.d,
          Wr = Wr => {
            rr.reset(), tr = !1, (0, Er.r)(Wr)
          },
          or = rr => {
            if (rr.isTrusted) {
              if (rr instanceof KeyboardEvent) {
                if ((0, Er.o)(rr), !lr(rr)) return;
                Or = !0
              }
              if (rr instanceof PointerEvent && "touch" === rr.pointerType) return hr = null, void Wr("touch");
              rr instanceof PointerEvent && (Jr(rr), cr = !0), ("pointerdown" !== rr.type || (rr => {
                let {
                  device: Wr,
                  inGame: or,
                  padMovesMouse: mr
                } = rr;
                return !("gamepad" === Wr && mr && or)
              })(Mr())) && Wr("keyboardMouse")
            }
          },
          mr = rr => {
            rr.isTrusted && (hr = null, Wr("touch"))
          },
          Zr = rr => {
            rr.isTrusted && "touch" !== rr.pointerType && !rr.relatedTarget && (hr = null)
          },
          dr = or => {
            if (!or.isTrusted || "touch" === or.pointerType) return;
            Jr(or);
            const mr = or.movementX || 0,
              Vr = or.movementY || 0;
            if (0 === mr && 0 === Vr) return;
            if (cr = !0, ar(!1), "keyboardMouse" === xr.d.get("activeInputDevice")) return;
            const Zr = Cr.isHolding(or.timeStamp),
              dr = Mr(),
              Rr = (rr => {
                let {
                  device: Wr,
                  inGame: or,
                  padMovesMouse: mr,
                  padHolding: xr
                } = rr;
                return ("gamepad" !== Wr || !mr) && "keyboardMouse" !== Wr && (or || !xr)
              })({
                ...dr,
                inGame: dr.inGame && (0, gr.g)(),
                padHolding: Zr
              });
            Rr && rr.add(mr, Vr, or.timeStamp) && (Wr("keyboardMouse"), tr = Cr.isStickOffRest())
          },
          Rr = rr => {
            ar("gamepad" === rr)
          },
          Xr = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", or, Xr), window.addEventListener("pointerdown", or, Xr), window.addEventListener("wheel", or, Xr), window.addEventListener("touchstart", mr, Xr), window.addEventListener("pointermove", dr, Xr), window.addEventListener("pointerout", Zr, Xr);
        const nr = Vr.l.subscribe("appManagerUpdated|activeInputDevice", Rr);
        return Rr(xr.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", or, Xr), window.removeEventListener("pointerdown", or, Xr), window.removeEventListener("wheel", or, Xr), window.removeEventListener("touchstart", mr, Xr), window.removeEventListener("pointermove", dr, Xr), window.removeEventListener("pointerout", Zr, Xr), hr = null, Vr.l.unsubscribe(nr), ar(!1)
        }
      },
      Hr = () => {
        const [rr, Wr] = (0, mr.useState)(Rr.l);
        return (0, Zr.e)(Rr.b, (() => {
          Wr((0, Rr.l)())
        })), (0, Zr.e)(nr.d, (() => {
          Wr((0, Rr.l)())
        })), rr
      }
  },
  10674: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      f: () => xr
    });
    const mr = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      xr = rr => mr.includes(rr)
  },
  10697: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr,
      g: () => Xr,
      i: () => Rr,
      l: () => dr
    });
    var mr = or(20),
      xr = or(1920),
      Vr = or(2088);
    const Zr = new Map,
      dr = (rr, Wr) => (Zr.has(rr) && console.warn(`Gameplay blocker "${rr}" registered twice; the newer one replaces it.`), Zr.set(rr, Wr), () => {
        Zr.get(rr) === Wr && Zr.delete(rr)
      }),
      Rr = () => (0, Vr.e)(document.activeElement),
      gr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Wr, or] of Zr)
          if (!rr.includes(Wr) && or()) return Wr;
        return null
      },
      Xr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === mr.d.get("gameState") && (!(0, xr.p)() && (!Rr() && null === gr(rr)))
      }
  },
  10631: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => pr,
      D: () => wr,
      F: () => Kr,
      G: () => zr,
      K: () => Ur,
      L: () => gr,
      O: () => Sr,
      R: () => Er,
      T: () => xr,
      X: () => mr,
      Y: () => lr,
      ab: () => Ar,
      c: () => kr,
      d: () => fr,
      eb: () => Or,
      fb: () => Lr,
      h: () => Xr,
      l: () => Rr,
      m: () => dr,
      o: () => Fr,
      q: () => Dr,
      r: () => Qr,
      v: () => Vr,
      y: () => nr
    });
    const mr = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      xr = mr.length,
      Vr = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(xr).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: rr
        }
      },
      Zr = Object.fromEntries(mr.map(((rr, Wr) => [rr, Wr]))),
      dr = rr => Zr[rr],
      Rr = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const mr = Math.hypot(rr.x, rr.y);
        if (mr <= Wr) return {
          x: 0,
          y: 0
        };
        const xr = Math.min(1, (mr - Wr) / Math.max(1e-4, or - Wr));
        return {
          x: rr.x / mr * xr,
          y: rr.y / mr * xr
        }
      },
      gr = ["exponential", "linear", "boost"],
      Xr = (rr, Wr) => {
        const or = Math.hypot(rr.x, rr.y);
        if (0 === or) return {
          x: 0,
          y: 0
        };
        const mr = ((rr, Wr) => {
          const or = Math.max(0, Math.min(1, rr));
          return "linear" === Wr ? or : or * or
        })(or, Wr);
        return {
          x: rr.x / or * mr,
          y: rr.y / or * mr
        }
      },
      nr = .5,
      Sr = .3,
      Er = .2,
      Br = dr("LT"),
      Nr = dr("RT"),
      Ur = rr => rr === Br || rr === Nr,
      zr = (rr, Wr) => {
        const or = dr(Wr);
        return Ur(or) ? rr[or] > .35 : rr[or] >= nr
      },
      Dr = (rr, Wr) => rr.map(((rr, or) => Ur(or) ? Wr[or] ? rr > .35 : rr >= .55 : rr >= nr)),
      pr = ["Up", "Down", "Left", "Right"],
      Kr = rr => pr.includes(rr),
      Lr = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(rr.x, rr.y) < Wr ? null : Math.abs(rr.x) > Math.abs(rr.y) ? rr.x > 0 ? "Right" : "Left" : rr.y > 0 ? "Down" : "Up"
      },
      lr = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Qr = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Fr = ["default", "slow", "off"],
      ar = 800,
      Cr = 250,
      Ar = (rr, Wr) => "off" === Wr ? null : "slow" === Wr ? {
        initialDelayMs: Math.max(rr.initialDelayMs, ar),
        intervalMs: Math.max(rr.intervalMs, Cr)
      } : rr;
    class fr {
      constructor(rr) {
        this.readTiming = rr, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(rr, Wr) {
        return rr ? this.held ? !!(this.timing && Wr >= this.nextFireMs) && (this.nextFireMs = Wr + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Wr + (null !== (or = null === (mr = this.timing) || void 0 === mr ? void 0 : mr.initialDelayMs) && void 0 !== or ? or : 0), !0) : (this.held = !1, !1);
        var or, mr
      }
      reset() {
        this.held = !1
      }
    }
    const wr = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Or = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class kr {
      constructor(rr) {
        this.timer = rr, this.direction = null
      }
      update(rr, Wr) {
        return rr !== this.direction && (this.timer.reset(), this.direction = rr), this.timer.update(null !== rr, Wr) ? rr : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11214: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => Vr
    });
    let mr = -1 / 0;
    const xr = () => {
        mr = performance.now()
      },
      Vr = rr => performance.now() - mr < rr
  },
  11173: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      g: () => Vr
    });
    var mr = or(10671),
      xr = or(10631);
    const Vr = rr => (0, xr.ab)(rr, (0, mr.h)().buttonRepeat),
      Zr = rr => new xr.d((() => Vr(rr)))
  },
  10684: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      f: () => Vr,
      h: () => dr
    });
    var mr = or(25),
      xr = or(10671);
    const Vr = (rr, Wr) => "OpenShop" === rr ? "shop" === Wr : "OpenLobbyLeaderboard" !== rr || "leaderboard" === Wr;
    let Zr = !1;
    const dr = rr => {
        rr !== Zr && (Zr = rr, mr.l.Un(xr.b, (0, xr.h)()))
      },
      Rr = () => ((rr, Wr) => "shop" === rr && Wr ? "shop" : "leaderboard")((0, xr.h)().leaderboardButton, Zr)
  },
  10681: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Rr,
      Cb: () => lr,
      E: () => dr,
      F: () => Lr,
      Fb: () => br,
      H: () => Sr,
      Hb: () => Fr,
      K: () => Er,
      O: () => nr,
      R: () => Kr,
      T: () => gr,
      W: () => zr,
      _: () => Cr,
      cb: () => pr,
      e: () => cr,
      fb: () => Nr,
      i: () => Gr,
      jb: () => Ur,
      l: () => Ar,
      nb: () => Br,
      p: () => Zr,
      rb: () => Dr,
      s: () => ar,
      t: () => Qr,
      v: () => kr,
      vb: () => Or,
      x: () => hr,
      y: () => Xr,
      yb: () => Vr
    });
    var mr = or(10662),
      xr = or(10631);
    const Vr = {
        min: 25,
        max: 500,
        step: 5
      },
      Zr = {
        min: 25,
        max: 100,
        step: 5
      },
      dr = {
        min: 0,
        max: .4,
        step: .01
      },
      Rr = {
        min: 25,
        max: 300,
        step: 5
      },
      gr = {
        min: .5,
        max: 6,
        step: .1
      },
      Xr = (rr, Wr) => {
        if (!Number.isFinite(rr)) return Wr.min;
        const or = Wr.min + Math.round((rr - Wr.min) / Wr.step) * Wr.step,
          mr = Math.min(Wr.max, Math.max(Wr.min, or));
        return Math.round(1e3 * mr) / 1e3
      },
      nr = rr => `${Math.round(rr)}%`,
      Sr = rr => nr(100 * rr),
      Er = rr => `${rr.toFixed(1)}\xd7`,
      Br = [{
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
      Nr = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Ur = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      zr = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Dr = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      pr = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Kr = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Lr = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      lr = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Qr = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Fr = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ar = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Cr = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Ar = {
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
      fr = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      wr = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Or = mr.c.map((rr => {
        let {
          group: Wr,
          actions: or
        } = rr;
        const mr = or.map((rr => ({
          kind: "action",
          action: rr
        })));
        return {
          titleKey: fr[Wr],
          rows: "gameplay" === Wr ? [...wr, ...mr] : mr
        }
      })),
      kr = xr.X.filter((rr => "Home" !== rr)),
      hr = 1e4;
    class cr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = rr, this.openButton = Wr, this.accepts = or, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(rr, Wr) {
        var or;
        this.updateIgnored(rr, Wr);
        const mr = Wr - (null !== (or = this.startMs) && void 0 !== or ? or : Wr) >= 250;
        for (const xr of kr)
          if (xr !== this.cancelButton && mr && !this.ignoredUntilMs.has(xr) && rr.wasPressed(xr) && this.accepts(xr)) return {
            kind: "bind",
            button: xr
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (rr.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Wr
        }
        return null === this.cancelDownAtMs ? null : rr.isHeld(this.cancelButton) && Wr - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : rr.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(rr) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (rr - this.cancelDownAtMs) / 700)
      }
      updateIgnored(rr, Wr) {
        if (null === this.startMs) {
          this.startMs = Wr;
          for (const Wr of kr) rr.isDown(Wr) && this.ignoredUntilMs.set(Wr, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Wr + 250)
        }
        for (const [or, mr] of this.ignoredUntilMs) {
          const xr = rr.isDown(or);
          mr === 1 / 0 ? xr || or !== this.openButton ? xr || this.ignoredUntilMs.delete(or) : this.ignoredUntilMs.set(or, Wr + 250) : Wr >= mr ? this.ignoredUntilMs.delete(or) : xr && this.ignoredUntilMs.set(or, 1 / 0)
        }
      }
    }
    const br = 6e3;
    class Gr {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(rr, Wr) {
        let {
          pressed: or,
          held: mr
        } = rr;
        if (or) {
          const rr = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== rr && Wr - rr < 1500 ? [...this.pressesAtMs, Wr] : [Wr], this.pressesAtMs.length >= 3) return 1
        }
        return mr ? (this.downAtMs ??= Wr, Math.min(1, (Wr - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11352: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return 0 === rr.length ? 0 : rr[Math.min(rr.length - 1, Math.floor(Wr * rr.length))]
    }

    function xr(rr) {
      return rr.toFixed(1)
    }
    or.d(Wr, {
      d: () => xr,
      f: () => mr
    })
  },
  11247: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      d: () => xr
    });
    var mr = or(25);
    const xr = "localBlockBroken";

    function Vr() {
      return {
        onPlayerChangeBlock(rr, Wr, or, Vr, Zr, dr) {
          "Air" === dr && mr.l.Un(xr)
        }
      }
    }
  },
  11235: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(1388);

    function xr(rr, Wr) {
      var or, xr;
      try {
        const or = (0, mr.c)();
        if ("function" === typeof or) {
          const mr = new or(rr, Wr);
          if (mr.type === rr) return mr
        }
      } catch {}
      const Vr = document.createEvent("Event");
      return Vr.initEvent(rr, null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.bubbles) && void 0 !== or && or, null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.cancelable) && void 0 !== xr && xr), Vr
    }
  },
  10712: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10717: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10724: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10731: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10734: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10737: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10742: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10748: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10756: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10764: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10769: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10774: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10777: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10784: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10788: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10794: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10803: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10809: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10817: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10820: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10822: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10830: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10837: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10846: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10849: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10852: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10860: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10865: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10873: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10877: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10880: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10888: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10897: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10906: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10915: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10921: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10923: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10929: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10938: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10947: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10949: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10958: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10961: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10970: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10979: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10986: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10995: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10999: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11003: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11012: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11016: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11024: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11031: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11034: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11041: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11050: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11059: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11067: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11073: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11082: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11084: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11091: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11099: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11103: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11105: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11109: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11116: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11125: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11130: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11138: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11142: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11145: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11149: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11151: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11153: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11159: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);