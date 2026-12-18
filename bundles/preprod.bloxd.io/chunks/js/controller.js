export const id = 38;
export const ids = [38];
export const modules = {
  12200: (ee, Pe, Ne) => {
    var Me = {
      "./nintendo/A.svg": 12206,
      "./nintendo/B.svg": 12210,
      "./nintendo/Down.svg": 12219,
      "./nintendo/Home.svg": 12225,
      "./nintendo/LB.svg": 12227,
      "./nintendo/LS.svg": 12236,
      "./nintendo/LT.svg": 12238,
      "./nintendo/Left.svg": 12246,
      "./nintendo/LeftStick.svg": 12248,
      "./nintendo/Menu.svg": 12251,
      "./nintendo/RB.svg": 12258,
      "./nintendo/RS.svg": 12262,
      "./nintendo/RT.svg": 12268,
      "./nintendo/Right.svg": 12274,
      "./nintendo/RightStick.svg": 12282,
      "./nintendo/Up.svg": 12289,
      "./nintendo/View.svg": 12298,
      "./nintendo/X.svg": 12305,
      "./nintendo/Y.svg": 12310,
      "./playstation/A.svg": 12312,
      "./playstation/B.svg": 12321,
      "./playstation/Down.svg": 12323,
      "./playstation/Home.svg": 12326,
      "./playstation/LB.svg": 12333,
      "./playstation/LS.svg": 12336,
      "./playstation/LT.svg": 12339,
      "./playstation/Left.svg": 12346,
      "./playstation/LeftStick.svg": 12349,
      "./playstation/Menu.svg": 12354,
      "./playstation/RB.svg": 12361,
      "./playstation/RS.svg": 12366,
      "./playstation/RT.svg": 12369,
      "./playstation/Right.svg": 12375,
      "./playstation/RightStick.svg": 12384,
      "./playstation/Up.svg": 12389,
      "./playstation/View.svg": 12396,
      "./playstation/X.svg": 12402,
      "./playstation/Y.svg": 12408,
      "./steamdeck/A.svg": 12415,
      "./steamdeck/B.svg": 12419,
      "./steamdeck/Down.svg": 12426,
      "./steamdeck/Home.svg": 12431,
      "./steamdeck/LB.svg": 12435,
      "./steamdeck/LS.svg": 12444,
      "./steamdeck/LT.svg": 12450,
      "./steamdeck/Left.svg": 12456,
      "./steamdeck/LeftStick.svg": 12458,
      "./steamdeck/Menu.svg": 12463,
      "./steamdeck/RB.svg": 12466,
      "./steamdeck/RS.svg": 12472,
      "./steamdeck/RT.svg": 12474,
      "./steamdeck/Right.svg": 12481,
      "./steamdeck/RightStick.svg": 12488,
      "./steamdeck/Up.svg": 12490,
      "./steamdeck/View.svg": 12492,
      "./steamdeck/X.svg": 12500,
      "./steamdeck/Y.svg": 12503,
      "./xbox/A.svg": 12505,
      "./xbox/B.svg": 12512,
      "./xbox/Down.svg": 12519,
      "./xbox/Home.svg": 12523,
      "./xbox/LB.svg": 12530,
      "./xbox/LS.svg": 12537,
      "./xbox/LT.svg": 12546,
      "./xbox/Left.svg": 12548,
      "./xbox/LeftStick.svg": 12556,
      "./xbox/Menu.svg": 12562,
      "./xbox/RB.svg": 12566,
      "./xbox/RS.svg": 12571,
      "./xbox/RT.svg": 12578,
      "./xbox/Right.svg": 12586,
      "./xbox/RightStick.svg": 12593,
      "./xbox/Up.svg": 12596,
      "./xbox/View.svg": 12600,
      "./xbox/X.svg": 12604,
      "./xbox/Y.svg": 12611
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 12200
  },
  12713: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      g: () => ye,
      j: () => Ye,
      k: () => le
    });
    var Me = Ne(2676);

    function qe() {
      var ee, Pe;
      return null !== (ee = null === (Pe = Me.b.get("_spectatorHud")) || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null
    }

    function ye() {
      return null !== qe()
    }

    function Ye(ee) {
      return function() {
        ye() || ee(...arguments)
      }
    }

    function te(ee, Pe) {
      if (null === ee || void 0 === ee) return !1;
      const Ne = qe();
      return null === Ne ? Pe(ee) : `${ee}` === `${Ne}`
    }

    function le(ee) {
      let Pe = qe();
      return Me.b.subscribe("_spectatorHud", (() => {
        const Ne = qe();
        Ne !== Pe && (Pe = Ne, ee(Ne))
      }))
    }
  },
  12148: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => qe,
      h: () => ye,
      j: () => Re,
      l: () => xe,
      m: () => se,
      o: () => te,
      r: () => Me,
      v: () => Le,
      x: () => me
    });
    const Me = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      qe = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Me
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      ye = {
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
      Ye = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      te = ee => {
        var Pe;
        return null !== (Pe = Ye.find((Pe => Pe.includes(ee)))) && void 0 !== Pe ? Pe : [ee]
      },
      le = Object.fromEntries(qe.flatMap((ee => {
        let {
          group: Pe,
          actions: Ne
        } = ee;
        return Ne.map((ee => [ee, Pe]))
      }))),
      se = ee => le[ee],
      Qe = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      xe = ee => {
        var Pe;
        return [se(ee), ...null !== (Pe = Qe[ee]) && void 0 !== Pe ? Pe : []]
      },
      Re = new Set(["menu", "inventory", "keyboard"]),
      Le = {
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
      me = new Set(["forward", "backward", "left", "right"])
  },
  12141: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => ze,
      D: () => Qe,
      H: () => Ke,
      I: () => De,
      e: () => Xe,
      f: () => Fe,
      i: () => Re,
      k: () => Le,
      l: () => ve,
      m: () => ke,
      o: () => We,
      r: () => Ve,
      s: () => Je,
      v: () => je,
      y: () => de
    });
    var Me = Ne(12148),
      qe = Ne(12157),
      ye = Ne(12110),
      Ye = Ne(12171);
    const te = ee => {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = Me.d.find((Pe => {
          let [Ne] = Pe;
          return Ne === ee
        }))) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : ee
      },
      le = (ee, Pe) => {
        var Ne;
        const qe = te(Pe);
        return null !== (Ne = ee[qe]) && void 0 !== Ne ? Ne : Me.h[qe]
      },
      se = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ee => {
        let [Pe, Ne] = ee;
        return [
          [Pe, Ne],
          [Ne, Pe]
        ]
      }))),
      Qe = (ee, Pe) => null !== ee && void 0 !== ee ? ee : "nintendo" === Pe,
      xe = ee => Qe((0, qe.g)().swapConfirmBack, (0, qe.j)()) && se.get(ee) || ee,
      Re = ee => le((0, qe.g)().bindings, xe(ee)),
      Le = ee => Me.h[te(xe(ee))],
      me = Object.keys(Me.h),
      he = ee => "gameplay" === (0, Me.m)(ee) ? ["gameplay"] : (0, Me.l)(ee),
      ue = (ee, Pe) => {
        const Ne = he(Pe);
        return he(ee).some((ee => Ne.includes(ee)))
      },
      He = (ee, Pe, Ne) => {
        const qe = le(ee, Pe),
          Ye = new Set((0, Me.o)(Pe)),
          se = [...Ye];
        for (let Me = se.pop(); Me; Me = se.pop())
          for (const Pe of me) {
            const ye = le(ee, Pe);
            Ye.has(Pe) || ye !== Ne && ye !== qe || !ue(Me, Pe) || (Ye.add(Pe), se.push(Pe))
          }
        const Qe = {
          ...ee
        };
        for (const xe of Ye) {
          const Pe = le(ee, xe) === qe ? Ne : qe,
            Ye = (0, Me.l)(xe).some((ee => Me.j.has(ee)));
          if ((0, ye.E)(Pe) && Ye) return null;
          Qe[te(xe)] = Pe
        }
        for (const ye of Object.keys(Qe)) Qe[ye] === Me.h[ye] && delete Qe[ye];
        return Qe
      },
      Xe = (ee, Pe) => null !== He((0, qe.g)().bindings, xe(ee), Pe),
      de = (ee, Pe) => {
        if (Re(ee) === Pe) return !0;
        const Ne = He((0, qe.g)().bindings, xe(ee), Pe);
        return !!Ne && ((0, qe.l)({
          bindings: Ne
        }), !0)
      },
      Ve = (ee, Pe) => {
        const Ne = (0, Me.o)(Pe);
        return me.filter((Pe => te(Pe) === Pe && !Ne.includes(Pe) && le(ee, xe(Pe)) !== Re(Pe)))
      },
      Fe = ["southpaw", "triggersSwapped"],
      Se = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Ze = ee => Object.keys(Se[ee]),
      je = (ee, Pe) => "southpaw" === ee ? Pe.swapSticks : Ze(ee).every((Ne => le(Pe.bindings, Ne) === Se[ee][Ne])),
      Ke = (ee, Pe) => {
        const Ne = (0, qe.g)();
        let ye = Ne.bindings;
        for (const qe of Ze(ee)) {
          const Ne = Pe ? Se[ee][qe] : Me.h[qe];
          if (ye = He(ye, qe, Ne), !ye) return !1
        }
        return (0, qe.l)({
          swapSticks: "southpaw" === ee ? Pe : Ne.swapSticks,
          bindings: ye
        }), !0
      },
      ze = () => {
        (0, qe.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      We = () => (0, qe.g)().swapSticks ? "RightStick" : "LeftStick",
      ke = () => (0, qe.g)().swapSticks ? "LeftStick" : "RightStick",
      De = ee => (0, qe.g)().swapSticks && (0, ye.E)(ee),
      Je = ee => De(ee) ? We() : ke(),
      ve = ee => {
        if (Me.x.has(ee)) return We();
        const Pe = Me.v[ee];
        return Pe && ("leaderboard" !== Pe || (0, Ye.e)(ee, (0, Ye.c)())) ? Re(Pe) : null
      }
  },
  12102: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ControllerCategory: () => ut,
      ControllerGlyph: () => dq,
      ControllerRoot: () => hY,
      PadLobbyShortcuts: () => pY,
      PadSneakChip: () => SY,
      PadTooltip: () => jY,
      attachPressToContinue: () => gY,
      getBoundButton: () => Qe.i,
      getControllerSettings: () => Re.g,
      getGlyphForNoaAction: () => Qe.l,
      getInventoryCursorState: () => Xt,
      getMenuShortcutButton: () => ON,
      getPadGlyphIconName: () => dY,
      getPadGlyphIconUrl: () => VY,
      getPadRepeatTiming: () => he.i,
      handOverPadFocus: () => Vt,
      hasActivePad: () => Ht,
      isPadSteppingSlots: () => dt
    });
    const Me = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var qe = Ne(1535),
      ye = Ne(1906),
      Ye = Ne(12108),
      te = Ne(80),
      le = Ne(23),
      se = Ne(29),
      Qe = Ne(12141),
      xe = Ne(12174),
      Re = Ne(12157),
      Le = Ne(12182),
      me = Ne(12110),
      he = Ne(12619),
      ue = Ne(12627),
      He = Ne(2315);
    const Xe = (ee, Pe, Ne) => Math.max(Pe, Math.min(Ne, ee)),
      de = ee => Math.min(ee.width, ee.height) / 720,
      Ve = ee => Math.max(.15, ee);
    class Fe {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ee, Pe) {
        const Ne = Math.hypot(ee.x, ee.y) >= (ee => Math.max(.3, ee))(Pe);
        return this.locked ? (this.locked = Ne, !1) : Ne
      }
    }
    const Se = (ee, Pe) => {
        const Ne = Xe(Pe.dtMs, 0, 100),
          Me = Ne / 1e3,
          qe = de(Pe.viewport) * (Pe.cursorSpeedPercent / 100),
          ye = (0, me.h)(Pe.stick, Ve(Pe.moveDeadzone)),
          Ye = Math.hypot(ye.x, ye.y),
          te = ((ee, Pe, Ne) => {
            if (Pe < .3) return 0;
            const Me = Ne / 350;
            return Pe >= .85 ? Math.min(1, ee + Me) : Math.max(0, ee - Me)
          })(ee.speedRamp, Ye, Ne);
        let le = ee.x,
          se = ee.y;
        if (Ye > 0) {
          const ee = .45 + .55 * te,
            Ne = Pe.context.overInteractive ? .45 : 1,
            Qe = 1400 * (ee => {
              const Pe = Xe(ee, 0, 1);
              return .3 * Pe + .7 * Pe * Pe
            })(Ye) * qe * ee * Ne;
          le += ye.x / Ye * Qe * Me, se += ye.y / Ye * Qe * Me
        }
        const Qe = Math.hypot(Pe.dpad.x, Pe.dpad.y);
        if (Qe > 0) {
          const ee = 500 * qe;
          le += Pe.dpad.x / Qe * ee * Me, se += Pe.dpad.y / Qe * ee * Me
        }
        const xe = Pe.context.magnetTarget;
        if (xe && Ye < .3 && 0 === Qe) {
          const ee = ((ee, Pe, Ne, Me, qe) => {
            const ye = Pe.x - ee.x,
              Ye = Pe.y - ee.y,
              te = Math.hypot(ye, Ye);
            if (0 === te) return {
              x: 0,
              y: 0
            };
            const le = Math.min(te, qe * (1 - Me / .3));
            let se = ye / te * le,
              Qe = Ye / te * le;
            if (Me > 0) {
              const ee = Ne.x / Me,
                Pe = Ne.y / Me,
                qe = se * ee + Qe * Pe;
              qe < 0 && (se -= qe * ee, Qe -= qe * Pe)
            }
            return {
              x: se,
              y: Qe
            }
          })({
            x: le,
            y: se
          }, xe, ye, Ye, 120 * de(Pe.viewport) * Me);
          le += ee.x, se += ee.y
        }
        return {
          x: Xe(le, 0, Math.max(0, Pe.viewport.width - 1)),
          y: Xe(se, 0, Math.max(0, Pe.viewport.height - 1)),
          speedRamp: te
        }
      },
      Ze = ee => {
        const Pe = (0, me.h)(ee, .2);
        return 0 !== Pe.x || 0 !== Pe.y
      },
      je = (ee, Pe) => {
        const Ne = (0, me.h)(ee, .2),
          Me = Math.hypot(Ne.x, Ne.y);
        if (0 === Me) return {
          x: 0,
          y: 0
        };
        const qe = Me * Me * 1600,
          ye = Xe(Pe, 0, 100) / 1e3;
        return {
          x: Ne.x / Me * qe * ye,
          y: Ne.y / Me * qe * ye
        }
      },
      Ke = (ee, Pe) => "y" === Pe ? ee.scrollHeight > ee.clientHeight + 1 : ee.scrollWidth > ee.clientWidth + 1,
      ze = (ee, Pe) => {
        if (!Ke(ee, Pe)) return !1;
        const Ne = getComputedStyle(ee),
          Me = "y" === Pe ? Ne.overflowY : Ne.overflowX;
        return "auto" === Me || "scroll" === Me
      },
      We = (ee, Pe, Ne) => {
        for (let ye = ee instanceof HTMLElement ? ee : null !== (Me = null === ee || void 0 === ee ? void 0 : ee.parentElement) && void 0 !== Me ? Me : null; ye; ye = ye.parentElement) {
          var Me;
          if (ze(ye, Pe)) return ye;
          if (ye === Ne) return null
        }
        if (Ne) return null;
        const qe = document.scrollingElement;
        return qe instanceof HTMLElement && Ke(qe, Pe) ? qe : null
      },
      ke = new WeakMap,
      De = (ee, Pe) => {
        const Ne = performance.now(),
          Me = ke.get(ee);
        if (Me && Me.axis === Pe && Ne - Me.atMs < 500 && (!Me.container || Me.container.isConnected)) return Me.container;
        const qe = Je(ee, Pe);
        return ke.set(ee, {
          axis: Pe,
          atMs: Ne,
          container: qe
        }), qe
      },
      Je = (ee, Pe) => {
        let Ne = ze(ee, Pe) ? ee : null,
          Me = Ne ? Ne.clientWidth * Ne.clientHeight : 0;
        for (const qe of ee.querySelectorAll("*")) {
          const ee = qe.clientWidth * qe.clientHeight;
          ee > Me && ze(qe, Pe) && (Ne = qe, Me = ee)
        }
        return Ne
      },
      ve = (ee, Pe, Ne) => "y" === Pe ? Ne < 0 ? ee.scrollTop > 0 : ee.scrollTop + ee.clientHeight < ee.scrollHeight - 1 : Ne < 0 ? ee.scrollLeft > 0 : ee.scrollLeft + ee.clientWidth < ee.scrollWidth - 1,
      pe = (ee, Pe, Ne) => {
        "y" === Pe ? ee.scrollBy({
          top: Ne,
          behavior: "instant"
        }) : ee.scrollBy({
          left: Ne,
          behavior: "instant"
        })
      },
      Ae = ee => {
        if (!ee || ee === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Pe = ee.getBoundingClientRect(),
          Ne = Math.max(0, Pe.left),
          Me = Math.max(0, Pe.top);
        return new DOMRect(Ne, Me, Math.min(window.innerWidth, Pe.right) - Ne, Math.min(window.innerHeight, Pe.bottom) - Me)
      },
      ne = (ee, Pe) => ee.left < Pe.right && Pe.left < ee.right && ee.top < Pe.bottom && Pe.top < ee.bottom;
    var Ue = Ne(64),
      we = Ne(1373),
      Ee = Ne.n(we),
      Te = Ne(1411);
    let oe = 0,
      ge = !1;
    class Ge {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ee) {
        this.element = ee, this.shownKey = "", this.gap = null
      }
      show(ee) {
        const Pe = this.element;
        if (!Pe) return;
        const Ne = ee ? this.keepOnScreen(Pe, ee) : null,
          Me = Ne ? `${Ne.left},${Ne.top},${Ne.width},${Ne.height}` : "";
        if (Me === this.shownKey) return;
        const qe = "" === this.shownKey;
        this.shownKey = Me, Pe.classList.toggle("Visible", null !== Ne), Ne && (Pe.classList.toggle("Snap", qe), Pe.style.width = `${Ne.width}px`, Pe.style.height = `${Ne.height}px`, Pe.style.transform = `translate(${Ne.left}px, ${Ne.top}px)`, qe && (Pe.offsetWidth, Pe.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ee, Pe) {
        var Ne;
        const Me = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!ge){ge=!0;const ee=document.createElement("div");ee.setAttribute("aria-hidden","true"),ee.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ee),new ResizeObserver((()=>{oe++})).observe(ee)}return String(oe)})()}`;
        (null === (Ne = this.gap) || void 0 === Ne ? void 0 : Ne.key) !== Me && (this.gap = {
          px: parseFloat(getComputedStyle(ee).paddingLeft) || 0,
          key: Me
        });
        const qe = this.gap.px + 2,
          ye = Math.max(Pe.left, qe),
          Ye = Math.max(Pe.top, qe),
          te = Math.min(Pe.left + Pe.width, window.innerWidth - qe),
          le = Math.min(Pe.top + Pe.height, window.innerHeight - qe);
        return te <= ye || le <= Ye ? Pe : {
          left: ye,
          top: Ye,
          width: te - ye,
          height: le - Ye
        }
      }
    }
    const re = ee => {
      let {
        placer: Pe,
        className: Ne
      } = ee;
      const Me = (0, Ue.useCallback)((ee => {
        Pe.setElement(ee)
      }), [Pe]);
      return (0, Te.jsx)("div", {
        ref: Me,
        className: Ee()("PadReticle", Ne),
        "aria-hidden": !0
      })
    };
    var Be = Ne(12636);
    const Ce = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const fe = new class {
      constructor() {
        this.state = Ce, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ee) {
        if (Pe = this.state, Ne = ee, (Pe.visible || Ne.visible) && (Pe.visible !== Ne.visible || Pe.x !== Ne.x || Pe.y !== Ne.y || Pe.pressed !== Ne.pressed)) {
          var Pe, Ne;
          this.state = ee;
          for (const Pe of this.listeners) Pe(ee)
        }
      }
      hide() {
        this.set(Ce)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    };
    var Ie = Ne(12641);
    const ie = (ee, Pe) => {
        let {
          kind: Ne,
          holding: Me,
          hasPress: qe,
          hasBack: ye,
          slotHasItem: Ye
        } = Pe;
        switch (ee) {
          case "primary":
            return "slot" === Ne ? "slotPrimary" : "recipe" === Ne || "button" === Ne ? qe ? "pressPrimary" : "click" : "textField" === Ne ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Ne ? "slotSecondary" : "button" !== Ne && "recipe" !== Ne || !qe ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Ne && Ye ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Ne && Ye && !Me ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Me ? "cancel" : ye ? "pressBack" : "close"
        }
      },
      Oe = ee => {
        const Pe = [];
        if (ee.hotbarPicking) return Pe.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Pe.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Pe;
        if (ee.holding) "slot" === ee.kind ? (Pe.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Pe.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ee.kind && Pe.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Pe.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Pe.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ee.openButtonCloses && Pe.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Ne;
          "slot" === ee.kind && ee.slotHasItem ? (Pe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Pe.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Pe.push({
            actions: ["inventoryQuickMove"],
            labelKey: ee.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Pe.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Pe.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ee.kind && "recipe" !== ee.kind || !ee.pressHints ? "button" === ee.kind || "recipe" === ee.kind ? Pe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ee.kind && Pe.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ee.pressHints.primary && Pe.push({
            actions: ["inventoryPrimary"],
            labelKey: ee.pressHints.primary
          }), ee.pressHints.secondary && Pe.push({
            actions: ["inventorySecondary"],
            labelKey: ee.pressHints.secondary
          }));
          const Me = null === (Ne = ee.pressHints) || void 0 === Ne ? void 0 : Ne.back;
          Me && Pe.push({
            actions: ["inventoryClose"],
            labelKey: Me
          });
          const qe = [];
          ee.openButtonCloses && qe.push("inventory"), Me || qe.push("inventoryClose"), qe.length > 0 && Pe.push({
            actions: qe,
            labelKey: "inventoryClose"
          })
        }
        return Pe.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ee.hasCategories ? Pe.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ee.hasList && Pe.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Pe
      };
    var ce = Ne(12648),
      ae = Ne(3186);
    class be {
      constructor(ee) {
        this.probes = ee, this.byContainer = new Map, this.byParent = new Map
      }
      find(ee, Pe) {
        const Ne = We(ee, "y", Pe);
        if (!Ne) return null;
        let Me = this.byContainer.get(Ne);
        return Me || (this.probes.push({
          element: Ne,
          rect: MP(Ne.getBoundingClientRect())
        }), Me = {
          container: Ne,
          box: Ae(Ne),
          group: NP(Ne)
        }, this.byContainer.set(Ne, Me)), Me
      }
      findForParent(ee, Pe) {
        let Ne = this.byParent.get(ee);
        return void 0 === Ne && (Ne = this.find(ee, Pe), this.byParent.set(ee, Ne)), Ne
      }
    }
    const eP = new WeakMap;
    let PP = 0;
    const NP = ee => {
        let Pe = eP.get(ee);
        return Pe || (Pe = "el:" + PP++, eP.set(ee, Pe)), Pe
      },
      MP = ee => ({
        left: ee.left,
        top: ee.top,
        width: ee.width,
        height: ee.height
      }),
      qP = ee => ee.width > 0 && ee.height > 0,
      yP = (ee, Pe) => qP(ee) && ee.left + ee.width > 0 && ee.top + ee.height > 0 && ee.left < Pe.width && ee.top < Pe.height,
      YP = (ee, Pe, Ne) => {
        const Me = ee.top + ee.height / 2;
        return yP(ee, Pe) && (!Ne || Me >= Ne.top && Me <= Ne.bottom)
      },
      tP = ee => ({
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2
      }),
      lP = (ee, Pe, Ne) => ee < 0 ? Ne >= 0 ? 0 : Pe - 1 : ((ee + Ne) % Pe + Pe) % Pe,
      sP = ee => "Left" === ee || "Right" === ee,
      QP = (ee, Pe, Ne) => {
        const Me = sP(Ne),
          qe = Me ? ee.top : ee.left,
          ye = Me ? ee.height : ee.width,
          Ye = Me ? Pe.top : Pe.left,
          te = Me ? Pe.height : Pe.width,
          le = Math.max(0, Math.max(Ye - (qe + ye), qe - (Ye + te)));
        return ye > 1.5 * te ? {
          gap: le,
          offset: Math.max(0, Ye - qe) + .1 * Math.max(0, qe - Ye)
        } : {
          gap: le,
          offset: Math.abs(Ye + te / 2 - (qe + ye / 2))
        }
      },
      xP = (ee, Pe, Ne) => {
        const Me = ((ee, Pe, Ne) => {
          const Me = tP(ee),
            qe = tP(Pe),
            ye = sP(Ne) ? Math.min(ee.width, Pe.width) / 4 : Math.min(ee.height, Pe.height) / 4;
          switch (Ne) {
            case "Right":
              return qe.x - Me.x >= ye ? Math.max(0, Pe.left - (ee.left + ee.width)) : null;
            case "Left":
              return Me.x - qe.x >= ye ? Math.max(0, ee.left - (Pe.left + Pe.width)) : null;
            case "Down":
              return qe.y - Me.y >= ye ? Math.max(0, Pe.top - (ee.top + ee.height)) : null;
            case "Up":
              return Me.y - qe.y >= ye ? Math.max(0, ee.top - (Pe.top + Pe.height)) : null
          }
        })(ee, Pe, Ne);
        if (null === Me) return null;
        const qe = QP(ee, Pe, Ne);
        return Me + 3 * qe.gap + .5 * qe.offset
      },
      RP = (ee, Pe) => Pe.visible || null !== Pe.scrollGroup && Pe.scrollGroup === ee.scrollGroup,
      LP = (ee, Pe, Ne, Me) => {
        let qe = null,
          ye = 1 / 0;
        for (const Ye of Pe) {
          if (Ye.key === ee.key || !RP(ee, Ye) || !Me(Ye)) continue;
          const Pe = xP(ee.rect, Ye.rect, Ne);
          null !== Pe && Pe < ye && (qe = Ye, ye = Pe)
        }
        return qe
      },
      mP = (ee, Pe, Ne) => {
        const Me = LP(ee, Pe, Ne, (() => !0));
        if (!Me || sP(Ne) || null === ee.scrollGroup || Me.scrollGroup === ee.scrollGroup) return Me;
        const qe = LP(ee, Pe, Ne, (Pe => 0 === QP(ee.rect, Pe.rect, Ne).gap));
        return null !== qe && void 0 !== qe ? qe : Me
      },
      hP = (ee, Pe, Ne) => {
        let Me = null,
          qe = 1 / 0;
        for (const ye of Pe) {
          if (!ye.visible || Ne && !Ne(ye)) continue;
          const Pe = tP(ye.rect),
            Ye = Math.hypot(Pe.x - ee.x, Pe.y - ee.y);
          Ye < qe && (Me = ye, qe = Ye)
        }
        return Me
      },
      uP = ee => {
        const {
          rect: Pe,
          clip: Ne
        } = ee;
        if (!Ne) return Pe;
        const Me = Math.max(Pe.left, Ne.left),
          qe = Math.max(Pe.top, Ne.top);
        return {
          left: Me,
          top: qe,
          width: Math.min(Pe.left + Pe.width, Ne.left + Ne.width) - Me,
          height: Math.min(Pe.top + Pe.height, Ne.top + Ne.height) - qe
        }
      },
      HP = (ee, Pe) => Pe.x >= ee.left && Pe.x < ee.left + ee.width && Pe.y >= ee.top && Pe.y < ee.top + ee.height,
      XP = (ee, Pe) => {
        let Ne = null,
          Me = 1 / 0;
        for (const qe of Pe) {
          const Pe = uP(qe);
          (qe.visible || qe.clip) && HP(Pe, ee) && (Pe.width * Pe.height < Me && (Ne = qe, Me = Pe.width * Pe.height))
        }
        return Ne
      },
      dP = ee => {
        let Pe = null;
        for (const Ne of ee) {
          if (!Ne.visible) continue;
          if (!Pe) {
            Pe = Ne;
            continue
          }
          const ee = Math.min(Pe.rect.height, Ne.rect.height) / 2,
            Me = Ne.rect.top - Pe.rect.top;
          (Me < -ee || Math.abs(Me) <= ee && Ne.rect.left < Pe.rect.left) && (Pe = Ne)
        }
        return Pe
      },
      VP = (ee, Pe, Ne, Me, qe) => {
        const ye = qe % Pe,
          Ye = Math.floor(qe / Pe);
        return {
          left: ee.left + ye * Ne,
          top: ee.top + Ye * Me,
          width: ee.width,
          height: ee.height
        }
      },
      FP = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      SP = ".LazyLoadedItemWrapper",
      ZP = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      jP = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      KP = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      zP = ee => ee.hasAttribute("data-inven-idx") ? "slot" : ee.hasAttribute("data-recipe-key") ? "recipe" : ee.hasAttribute("data-craft-ingredient") || (0, ae.t)(ee) ? "info" : (0, Be.J)(ee) ? "textField" : "button",
      WP = (ee, Pe) => "slot" === Pe ? Number(ee.getAttribute("data-inven-idx")) : null,
      kP = ee => ee.matches(SP) ? ee.querySelector(ZP) : ee,
      DP = ee => {
        var Pe, Ne;
        return {
          element: ee,
          recipe: null !== (Pe = ee && (null === (Ne = kP(ee)) || void 0 === Ne ? void 0 : Ne.getAttribute("data-recipe-key"))) && void 0 !== Pe ? Pe : null
        }
      },
      JP = ee => {
        const Pe = kP(ee);
        if (!Pe) return {
          kind: "pending",
          idx: null
        };
        const Ne = zP(Pe);
        return {
          kind: Ne,
          idx: WP(Pe, Ne)
        }
      },
      vP = ee => {
        const Pe = [];
        for (const [Ne, Me] of jP) {
          ee.matches(Me) && Pe.push([Ne, ee]);
          for (const qe of ee.querySelectorAll(Me)) Pe.push([Ne, qe])
        }
        return Pe
      },
      pP = (ee, Pe) => {
        for (const [Ne, Me] of ee)
          if (Me.contains(Pe)) return Ne;
        return "other"
      },
      AP = (ee, Pe, Ne, Me, qe, ye, Ye, te) => {
        var le;
        const se = ee.children,
          Qe = MP(se[0].getBoundingClientRect()),
          xe = [{
            element: se[0],
            rect: Qe
          }];
        if (ye.push(xe[0]), 0 === Qe.width || 0 === Qe.height) return;
        let Re = 1;
        for (; Re < se.length && Math.abs(se[Re].getBoundingClientRect().top - Qe.top) < 1;) Re++;
        const Le = ee => {
            const Pe = {
              element: se[ee],
              rect: MP(se[ee].getBoundingClientRect())
            };
            return ye.push(Pe), xe.push(Pe), Pe.rect
          },
          me = Re > 1 ? Le(1).left - Qe.left : Qe.width,
          he = se.length > Re ? Le(Re).top - Qe.top : Qe.height,
          ue = Ye.find(ee, Pe);
        let He = null;
        if (ue) {
          var Xe;
          const {
            container: ee,
            box: Pe
          } = ue;
          He = null !== (Xe = te.get(ee)) && void 0 !== Xe ? Xe : null, He || (He = {
            top: ee.scrollTop,
            left: ee.scrollLeft,
            box: Pe,
            viewport: Me,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, te.set(ee, He)), He.probes.push(...xe)
        }
        const de = qe.length;
        for (let Ze = 0; Ze < se.length; Ze++) {
          var Ve, Fe, Se;
          const ee = se[Ze],
            Pe = VP(Qe, Re, me, he, Ze),
            ye = ee.firstElementChild ? ee.querySelector(ZP) : null,
            Ye = ye ? zP(ye) : "pending";
          qe.push({
            key: NP(ee),
            rect: Pe,
            panel: Ne,
            scrollGroup: null !== (Ve = null === ue || void 0 === ue ? void 0 : ue.group) && void 0 !== Ve ? Ve : null,
            visible: YP(Pe, Me, null === ue || void 0 === ue ? void 0 : ue.box),
            clip: null !== (Fe = null === ue || void 0 === ue ? void 0 : ue.box) && void 0 !== Fe ? Fe : null,
            element: ee,
            kind: Ye,
            idx: ye ? WP(ye, Ye) : null,
            scrollContainer: null !== (Se = null === ue || void 0 === ue ? void 0 : ue.container) && void 0 !== Se ? Se : null
          })
        }
        null === (le = He) || void 0 === le || le.targets.push(...qe.slice(de))
      },
      nP = ee => ee instanceof Element && null !== ee.closest(SP),
      UP = ee => null !== ee.scrollContainer && nP(ee.element);
    class wP {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ee, Pe, Ne, Me) {
        this.latched = {
          source: ee,
          focusKey: Pe,
          sinceMs: Ne,
          hold: {
            id: ++this.presses,
            holdMs: Me
          }
        }
      }
      update(ee, Pe, Ne) {
        const Me = this.latched;
        return Me ? ee && Pe === Me.focusKey ? Ne - Me.sinceMs < Me.hold.holdMs ? null : (this.latched = null, Me.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.latched) || void 0 === Pe ? void 0 : Pe.hold) && void 0 !== ee ? ee : null
      }
      reset() {
        this.latched = null
      }
    }
    var EP = Ne(12655);
    const TP = {
        kind: "none"
      },
      oP = ee => ({
        x: ee.clientX,
        y: ee.clientY
      }),
      gP = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class GP {
      constructor() {
        this.hovered = TP, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ee, Pe, Ne, Me, qe) {
        const ye = null !== Pe ? {
            kind: "slot",
            idx: Pe
          } : Ne ? {
            kind: "element",
            element: Ne
          } : TP,
          Ye = `${qe}|${Math.round(Me.clientX)},${Math.round(Me.clientY)}`,
          te = (le = this.hovered, se = ye, "slot" === le.kind && "slot" === se.kind ? le.idx === se.idx : "element" === le.kind && "element" === se.kind ? le.element === se.element : le.kind === se.kind);
        var le, se;
        if (te && Ye === this.signature) return;
        const Qe = !te || qe !== this.holding || "" === this.signature;
        this.signature = Ye, this.holding = qe, this.lastPoint = Me;
        const xe = this.hovered;
        if (this.hovered = ye, "slot" === ye.kind) return this.leaveElement(xe, null, Me), void(Qe ? ee.hover(ye.idx, Me) : ee.moveTo(Me));
        if (te) return void("element" === ye.kind ? (0, Be.n)(ye.element, ye.element, oP(Me)) : ee.hover(null, Me));
        ee.hover(null, Me);
        const Re = "element" === ye.kind ? ye.element : null;
        "element" === xe.kind ? (0, Be.n)(xe.element, Re, oP(Me)) : Re && (0, Be.n)(null, Re, oP(Me))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ee) {
        const Pe = this.hovered;
        this.hovered = TP, this.signature = "", "none" !== Pe.kind && (this.leaveElement(Pe, null, this.lastPoint), ee && "slot" === Pe.kind && ee.hover(null, this.lastPoint))
      }
      leaveElement(ee, Pe, Ne) {
        "element" === ee.kind && (0, Be.n)(ee.element, Pe, oP(Ne))
      }
    }
    class rP {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ee, Pe) {
        Ze(ee) && (this.lastTiltedMs = Pe)
      }
      allowsClick(ee) {
        return ee - this.lastTiltedMs > 150
      }
    }
    class BP {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ee) {
        return 0 !== (0, me.h)(ee, .2).y
      }
      step(ee, Pe, Ne) {
        ee !== this.container && (this.container = ee, this.remainder = 0);
        const Me = je(Pe, Ne).y;
        if (0 === Me) return this.remainder = 0, !1;
        const qe = this.remainder + Me,
          ye = Math.trunc(qe);
        if (this.remainder = qe - ye, 0 === ye) return !1;
        const Ye = ee.scrollTop;
        return ee.scrollTop = Ye + ye, ee.scrollTop !== Ye
      }
      current() {
        var ee;
        return null !== (ee = this.container) && void 0 !== ee && ee.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var CP = Ne(12663);
    const fP = "[data-pad-inventory-default]",
      IP = ".HotBarGameItemsContainer .InvenItem.Selected",
      iP = {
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
      OP = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      cP = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      aP = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      bP = [...cP, ...aP],
      eN = () => {
        return ee = (0, Qe.i)("inventory"), !bP.map(Qe.i).includes(ee) && !(0, me.E)(ee);
        var ee
      },
      PN = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      NN = (ee, Pe) => {
        const Ne = !(null === Pe || void 0 === Pe || !Pe.isHolding());
        return function(ee, Pe) {
          const Ne = ee.find((ee => ee.visible && Pe(ee)));
          if (Ne) return Ne;
          for (var Me = arguments.length, qe = new Array(Me > 2 ? Me - 2 : 0), ye = 2; ye < Me; ye++) qe[ye - 2] = arguments[ye];
          for (const Ye of qe) {
            const Pe = dP(ee.filter(Ye));
            if (Pe) return Pe
          }
          return dP(ee)
        }(ee, (ee => {
          const {
            element: Pe
          } = ee;
          return Pe.matches(fP) || null !== Pe.querySelector(fP) || Pe.matches(IP)
        }), (ee => "slot" === ee.kind ? Ne || null !== ee.idx && !(null === Pe || void 0 === Pe || !Pe.hasItemAt(ee.idx)) : "recipe" === ee.kind || "pending" === ee.kind), (ee => "slot" === ee.kind || "button" === ee.kind))
      };
    class MN {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ee => {
          ee.some((ee => !nP(ee.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ee => {
          this.scrolled(ee.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ee = [],
              Pe = [];
            let Ne = !1;
            const Me = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              qe = new Map,
              ye = new be(Pe);
            for (const xe of document.querySelectorAll(FP)) {
              const Qe = vP(xe);
              Ne ||= null !== xe.querySelector(".CreativeCategoryTab");
              for (const Ne of xe.querySelectorAll(`${SP}:first-child`)) {
                const Ye = Ne.parentElement;
                AP(Ye, xe, pP(Qe, Ye), Me, ee, Pe, ye, qe)
              }
              for (const Ne of xe.querySelectorAll(ZP)) {
                var Ye, te, le, se;
                if (Ne.closest(SP) || Ne.closest("[data-pad-ignore]")) continue;
                const Re = null === (Ye = Ne.parentElement) || void 0 === Ye ? void 0 : Ye.closest(ZP);
                if (Re && xe.contains(Re)) continue;
                const Le = zP(Ne),
                  me = WP(Ne, Le);
                if (-1 === me) continue;
                const he = MP(Ne.getBoundingClientRect());
                Pe.push({
                  element: Ne,
                  rect: he
                });
                const ue = ye.findForParent(Ne.parentElement, xe),
                  He = ue && !qe.has(ue.container) ? ue : null;
                (He ? qP(he) : yP(he, Me)) && ee.push({
                  key: NP(Ne),
                  rect: he,
                  panel: pP(Qe, Ne),
                  scrollGroup: null !== (te = null === He || void 0 === He ? void 0 : He.group) && void 0 !== te ? te : null,
                  visible: YP(he, Me, null === He || void 0 === He ? void 0 : He.box),
                  clip: null !== (le = null === He || void 0 === He ? void 0 : He.box) && void 0 !== le ? le : null,
                  element: Ne,
                  kind: Le,
                  idx: me,
                  scrollContainer: null !== (se = null === He || void 0 === He ? void 0 : He.container) && void 0 !== se ? se : null
                })
              }
            }
            for (const [xe, Re] of qe) Re.holdsOthers = Pe.some((ee => ee.element !== xe && xe.contains(ee.element) && !ee.element.closest(SP)));
            const Qe = new Map;
            for (const xe of ee) Qe.set(xe.element, xe);
            return {
              targets: ee,
              byElement: Qe,
              hasCategories: Ne,
              probes: Pe,
              scrollers: qe
            }
          })(), this.observer.disconnect();
          for (const ee of document.querySelectorAll(FP)) this.observer.observe(ee, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ee) {
        !this.set || ee instanceof Element && ((ee, Pe) => {
          const Ne = ee.scrollers.get(Pe);
          if (!Ne || Ne.holdsOthers || Pe.scrollLeft !== Ne.left) return !1;
          const Me = Pe.scrollTop - Ne.top;
          if (0 === Me) return !0;
          Ne.top = Pe.scrollTop;
          for (const qe of Ne.probes) qe.rect.top -= Me;
          for (const qe of Ne.targets) qe.rect.top -= Me, qe.visible = YP(qe.rect, Ne.viewport, Ne.box);
          return !0
        })(this.set, ee) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ee => {
          return Pe = ee.rect, Ne = ee.element.getBoundingClientRect(), !(Pe.left === Ne.left && Pe.top === Ne.top && Pe.width === Ne.width && Pe.height === Ne.height);
          var Pe, Ne
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const qN = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(me.y.map((ee => [ee, (0, he.e)(me.C)]))), this.stickRepeat = new me.c((0, he.e)(me.cb)), this.pageUpTimer = (0, he.e)(me._), this.pageDownTimer = (0, he.e)(me._), this.stickGate = new Fe, this.pointer = null, this.activePress = null, this.dropLatch = new wP, this.scroller = new BP, this.scrollStickClick = new rP, this.hover = new GP, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Ge, this.targets = new MN, this.hasCategories = !1, this.wasShowing = !1, this.state = EP.b, this.isActive = () => (0, ce.j)(), this.isShowing = () => "inventory" === xe.e.getActiveConsumerName() && (0, Le.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, ce.f)()), (0, ce.j)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ee;
            this.reopenSlotIdx = null !== (ee = this.focused ? JP(this.focused).idx : null) && void 0 !== ee ? ee : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ce.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ee => {
            (0, te.unstable_batchedUpdates)((() => {
              this.frame(ee)
            }))
          }, this.shouldBlockRealPointer = ee => ee.isTrusted && !(0, He.o)(ee) && this.isShowing(), this.noteRealPointer = ee => {
            ee instanceof MouseEvent && ee.isTrusted && !(0, He.o)(ee) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ee.clientX, this.lastRealPointer.y = ee.clientY)
          }, this.wakePressActs = ee => {
            var Pe;
            return ee === (0, Qe.i)("inventoryClose") ? !(null !== (Pe = (0, ce.f)()) && void 0 !== Pe && Pe.isHolding()) : !(ee !== (0, Qe.i)("inventory") || !eN()) || ((0, me.E)(ee) ? this.isNavButton(ee) : aP.some((Pe => (0, Qe.i)(Pe) === ee)))
          }
        }
        frame(ee) {
          var Pe, Ne, Me, qe, ye;
          const Ye = (0, ce.f)();
          if (!(0, Le.j)()) return void(this.wasShowing && (this.endInteraction(Ye), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ee.wokeDevice && this.focusWakePointer(!(null === Ye || void 0 === Ye || !Ye.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Re.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const te = performance.now();
          this.handleNavigation(ee, te), this.handlePanels(ee), this.handlePaging(ee, te), this.handleScroll(ee), this.handleButtons(ee, te, Ye), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const le = this.ensureFocus(),
            se = this.focusContext(Ye);
          this.ring.show(le);
          const xe = "slot" === se.kind ? se.idx : null,
            me = null !== (Pe = null === (Ne = se.actionElement) || void 0 === Ne ? void 0 : Ne.querySelector(".DoCraftItem")) && void 0 !== Pe ? Pe : se.actionElement;
          this.pointer ? (this.hover.sync(Ye, xe, me, ((ee, Pe) => {
            const Ne = Pe ? gP() : 0;
            return {
              clientX: ee.x - Ne,
              clientY: ee.y - Ne
            }
          })(this.pointer, se.holding), se.holding), fe.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ee.isHeld((0, Qe.i)("inventoryPrimary"))
          })) : le && this.focused && this.hover.sync(Ye, xe, me, ((ee, Pe) => {
            if (!Pe) return {
              clientX: ee.left + ee.width - 10,
              clientY: ee.top + ee.height / 2 - 10
            };
            const Ne = gP();
            return {
              clientX: ee.left + ee.width / 2 - Ne,
              clientY: ee.top + ee.height / 2 - Ne
            }
          })(le, se.holding), se.holding), this.publishState({
            showing: !0,
            kind: se.kind,
            holding: se.holding,
            slotHasItem: se.slotHasItem,
            pressHints: null !== (Me = null === (qe = se.press) || void 0 === qe ? void 0 : qe.hints) && void 0 !== Me ? Me : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && UP(this.focusTarget),
            openButtonCloses: eN(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === se.kind && !(null === (ye = se.actionElement) || void 0 === ye || !ye.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ee) {
          var Pe;
          const Ne = (0, Le.c)();
          if (!Ne) return;
          this.targets.revalidate();
          const Me = this.getTargets().targets;
          this.setFocus(null !== (Pe = XP(Ne, Me)) && void 0 !== Pe ? Pe : ee ? hP(Ne, Me, (ee => {
            let {
              rect: Pe
            } = ee;
            const Me = Math.max(Pe.left - Ne.x, 0, Ne.x - (Pe.left + Pe.width)),
              qe = Math.max(Pe.top - Ne.y, 0, Ne.y - (Pe.top + Pe.height));
            return Math.hypot(Me, qe) <= Math.min(Pe.width, Pe.height) / 2
          })) : null, !1), "cursor" === (0, Re.g)().inventoryNavigation && (this.pointer = {
            x: Ne.x,
            y: Ne.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ee = this.lastRealPointer;
          if (!ee || "keyboardMouse" !== le.d.get("activeInputDevice")) return;
          const Pe = document.elementFromPoint(ee.x, ee.y);
          Pe && (0, Be.n)(null, Pe, ee)
        }
        endInteraction(ee) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Pe of this.dpadTimers.values()) Pe.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ee), this.ring.hide(), this.releasePointer(), this.publishState(EP.b)
        }
        getTargets() {
          const ee = this.targets.get();
          return this.hasCategories = ee.hasCategories, ee
        }
        currentTarget() {
          var ee;
          return this.focused && null !== (ee = this.getTargets().byElement.get(this.focused)) && void 0 !== ee ? ee : null
        }
        readFocusRect() {
          const ee = this.focused;
          if (null === ee || void 0 === ee || !ee.isConnected || !ee.closest(FP)) return null;
          const Pe = ee.getBoundingClientRect();
          return Pe.width > 0 && Pe.height > 0 ? {
            left: Pe.left,
            top: Pe.top,
            width: Pe.width,
            height: Pe.height
          } : null
        }
        ensureFocus() {
          const ee = this.readFocusRect();
          if (ee || this.pointer) return ee;
          const {
            targets: Pe,
            byElement: Ne
          } = this.getTargets();
          let Me = null,
            qe = !1;
          if (this.lastRect) Me = hP(tP(this.lastRect), Pe);
          else {
            var ye, Ye;
            const ee = ((ee, Pe) => {
                const Ne = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Ne ? NN(ee.filter((ee => Ne.contains(ee.element))), Pe) : null
              })(Pe, (0, ce.f)()),
              te = Pe.find((ee => null !== ee.idx && ee.idx === this.reopenSlotIdx)),
              le = document.querySelector(IP);
            qe = null !== ee || void 0 !== te, Me = null !== (ye = null !== (Ye = null !== ee && void 0 !== ee ? ee : te) && void 0 !== Ye ? Ye : le && Ne.get(le)) && void 0 !== ye ? ye : dP(Pe)
          }
          return this.setFocus(Me, qe), this.lastRect
        }
        setFocus(ee) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ee && (this.focused = ee.element, this.focusTarget = ee, this.panelMemory.set(ee.panel, ee.element), Pe && ee.scrollContainer && ((ee, Pe) => {
            const Ne = ee.getBoundingClientRect(),
              Me = Ae(Pe),
              qe = Pe.scrollTop;
            return Ne.top < Me.top ? Pe.scrollTop -= Me.top - Ne.top : Ne.bottom > Me.bottom && (Pe.scrollTop += Ne.bottom - Me.bottom), Pe.scrollTop !== qe
          })(ee.element, ee.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Re.g)().inventoryNavigation) {
              if (this.lastRect) {
                const ee = tP(this.lastRect);
                this.pointer = {
                  x: ee.x,
                  y: ee.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ee = this.lastRect ? tP(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ee.x,
            y: ee.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, fe.hide()
        }
        hoverAtPointer() {
          var ee;
          const Pe = XP(this.pointer, this.getTargets().targets);
          this.focusTarget = Pe, (null === Pe || void 0 === Pe ? void 0 : Pe.element) !== this.focused && (this.focused = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.element) && void 0 !== ee ? ee : null, Pe && (this.panelMemory.set(Pe.panel, Pe.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ee, Pe) {
          const Ne = this.focusTarget,
            Me = Ne && (0, Re.g)().cursorMagnetism ? tP(uP(Ne)) : null;
          this.pointer = Se(this.pointer, {
            stick: ee.leftStick,
            moveDeadzone: (0, Re.g)().moveDeadzone,
            dpad: Pe,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, Re.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Me
            }
          })
        }
        move(ee) {
          this.targets.revalidate();
          const Pe = this.currentTarget();
          Pe && this.setFocus(mP(Pe, this.getTargets().targets, ee))
        }
        step(ee) {
          const Pe = this.pointer;
          if (Pe && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ee, Pe, Ne) => {
            var Me;
            const qe = {
              key: "",
              rect: {
                left: ee.x,
                top: ee.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Me = mP(qe, Pe, Ne)) && void 0 !== Me ? Me : hP(ee, Pe)
          })(Pe, this.getTargets().targets, ee));
          this.move(ee)
        }
        isNavButton(ee) {
          return !cP.some((Pe => (0, Qe.i)(Pe) === ee)) && !(ee === (0, Qe.i)("inventory") && eN())
        }
        handleNavigation(ee, Pe) {
          const Ne = (0, Re.g)().inventoryNavigation,
            Me = {
              x: 0,
              y: 0
            };
          let qe = null;
          for (const le of me.y) {
            const ye = this.isNavButton(le) && ee.isHeld(le);
            ye && (Me.x += iP[le].x, Me.y += iP[le].y), this.dpadTimers.get(le).update(ye, Pe) && "cursor" !== Ne && (qe ??= le)
          }
          const ye = this.stickGate.update(ee.leftStick, (0, Re.g)().moveDeadzone);
          if (qe && (this.step(qe), this.stickGate.lock()), "slot" !== Ne) {
            const Pe = ((ee, Pe, Ne, Me) => "hybrid" !== ee ? "cursor" === ee : !Me && (Pe || Ne))(Ne, null !== this.pointer, ye, null !== qe);
            return Pe && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ee, "cursor" === Ne ? Me : {
              x: 0,
              y: 0
            }))
          }
          const Ye = (0, me.h)(ee.leftStick, (0, Re.g)().moveDeadzone),
            te = this.stickRepeat.update(ye ? (0, me.db)(Ye) : null, Pe);
          te && this.move(te)
        }
        applyCategoryPlace() {
          const ee = this.placeAfterCategory;
          if (!ee) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Pe = hP(tP(ee.rect), this.getTargets().targets, (Pe => Pe.scrollGroup === ee.scrollGroup));
          this.setFocus(Pe, !1)
        }
        applyFocusRequest() {
          const ee = (0, ce.t)();
          ee && (this.targets.invalidate(), this.setFocus((0, ce.d)(this.getTargets().targets, ee)))
        }
        handlePanels(ee) {
          var Pe, Ne, Me;
          const qe = ee.wasPressed((0, Qe.i)("inventoryPanelPrevious")),
            ye = ee.wasPressed((0, Qe.i)("inventoryPanelNext"));
          if (!qe && !ye) return;
          const {
            targets: Ye
          } = this.getTargets(), te = (le = ((ee, Pe) => {
            const Ne = [];
            for (const qe of ee) qe.visible && !Ne.includes(qe.panel) && Ne.push(qe.panel);
            const Me = ee => {
              const Me = Pe.indexOf(ee);
              return -1 === Me ? Pe.length + Ne.indexOf(ee) : Me
            };
            return Ne.sort(((ee, Pe) => Me(ee) - Me(Pe)))
          })(Ye, KP), se = null !== (Pe = null === (Ne = this.focusTarget) || void 0 === Ne ? void 0 : Ne.panel) && void 0 !== Pe ? Pe : null, xe = ye ? 1 : -1, 0 === le.length ? null : le[lP(null === se ? -1 : le.indexOf(se), le.length, xe)]);
          var le, se, xe;
          if (null === te) return;
          const Re = this.panelMemory.get(te),
            Le = Ye.filter((ee => ee.panel === te)),
            me = null !== (Me = Le.find((ee => ee.element === Re && ee.visible))) && void 0 !== Me ? Me : NN(Le, (0, ce.f)());
          this.setFocus(me)
        }
        handlePaging(ee, Pe) {
          const Ne = (0, Qe.i)("menuPageUp"),
            Me = (0, Qe.i)("menuPageDown"),
            qe = this.pageUpTimer.update(ee.isHeld(Ne), Pe),
            ye = this.pageDownTimer.update(ee.isHeld(Me), Pe);
          if (!qe && !ye) return;
          const Ye = ye ? 1 : -1;
          if (!ee.wasPressed(ye ? Me : Ne) && this.hasCategories) return;
          if ((ee => {
              const Pe = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Pe.length) return !1;
              const Ne = Pe.findIndex((ee => ee.classList.contains("Selected"))),
                Me = Pe[lP(Ne, Pe.length, ee)];
              return (0, Be.m)(Me, (0, Be.w)(Me)), !0
            })(Ye)) {
            var te, le;
            this.targets.invalidate();
            const ee = null !== (te = null === (le = this.focusTarget) || void 0 === le ? void 0 : le.scrollGroup) && void 0 !== te ? te : null,
              Pe = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ee && Pe && !this.pointer ? {
              rect: Pe,
              scrollGroup: ee
            } : null)
          }
          const {
            targets: se
          } = this.getTargets(), xe = this.currentTarget(), Re = xe && UP(xe) ? xe : se.find((ee => UP(ee) && ee.visible));
          if (!Re) return;
          const Le = ((ee, Pe, Ne, Me) => {
            if (null === ee.scrollGroup) return null;
            const qe = tP(ee.rect),
              ye = qe.x,
              Ye = qe.y + ("Down" === Ne ? Me : -Me);
            let te = null,
              le = 1 / 0;
            for (const se of Pe) {
              if (se.scrollGroup !== ee.scrollGroup || se.key === ee.key) continue;
              const Pe = tP(se.rect);
              if ("Down" === Ne ? Pe.y <= qe.y : Pe.y >= qe.y) continue;
              const Me = Math.hypot(Pe.x - ye, Pe.y - Ye);
              Me < le && (te = se, le = Me)
            }
            return te
          })(Re, se, Ye > 0 ? "Down" : "Up", Re.scrollContainer.clientHeight);
          this.setFocus(null !== Le && void 0 !== Le ? Le : Re)
        }
        handleScroll(ee) {
          var Pe, Ne, Me, qe, ye, Ye;
          if (!this.scroller.isScrolling(ee.rightStick)) return void this.scroller.reset();
          const {
            targets: te
          } = this.getTargets(), le = this.pointer, se = !le && this.focusTarget && UP(this.focusTarget) ? this.focusTarget.scrollContainer : null, Qe = le && (null === (Pe = te.find((ee => ee.clip && HP(ee.clip, le)))) || void 0 === Pe ? void 0 : Pe.scrollContainer), xe = null !== (Ne = null !== (Me = null !== (qe = this.scroller.current()) && void 0 !== qe ? qe : Qe) && void 0 !== Me ? Me : se) && void 0 !== Ne ? Ne : null === (ye = te.find(UP)) || void 0 === ye ? void 0 : ye.scrollContainer;
          if (!xe || !this.scroller.step(xe, ee.rightStick, ee.dtMs)) return;
          this.targets.scrolled(xe);
          const Re = le || (null === (Ye = this.focusTarget) || void 0 === Ye ? void 0 : Ye.scrollContainer) !== xe ? null : this.readFocusRect();
          if (!Re) return;
          const Le = Ae(xe),
            me = tP(Re);
          if (me.y < Le.top || me.y > Le.bottom) {
            const ee = this.focusTarget.scrollGroup,
              Pe = hP(me, this.getTargets().targets, (Pe => Pe.scrollGroup === ee));
            this.setFocus(Pe, !1)
          }
        }
        focusContext(ee) {
          const {
            kind: Pe,
            idx: Ne
          } = this.focused ? JP(this.focused) : {
            kind: null,
            idx: null
          }, Me = this.focused ? kP(this.focused) : null, qe = Me ? (0, CP.b)(Me) : null;
          return {
            kind: Pe,
            idx: Ne,
            actionElement: Me,
            press: qe,
            hasPress: null !== qe,
            hasBack: !(null === qe || void 0 === qe || !qe.back),
            holding: ee.isHolding(),
            slotHasItem: null !== Ne && ee.hasItemAt(Ne)
          }
        }
        handleButtons(ee, Pe, Ne) {
          var Me, qe;
          if (!this.activePress || ee.isHeld(this.activePress.button) && (Me = this.activePress.target, qe = this.focused, null !== Me.recipe ? DP(qe).recipe === Me.recipe : qe === Me.element) || this.releasePress(), this.scrollStickClick.update(ee.rightStick, Pe), !this.handleHotbarPick(ee, Ne)) {
            for (const [Me, qe] of OP) {
              const ye = (0, Qe.i)(qe);
              if (!ee.wasPressed(ye) || "openButton" === Me && !eN()) continue;
              if ("RS" === ye && !this.scrollStickClick.allowsClick(Pe)) continue;
              const Ye = this.focusContext(Ne),
                te = ie(Me, Ye);
              te && this.runIntent(te, Ye, ye, Ne)
            }
            this.handleDrop(ee, Pe, Ne)
          }
        }
        handleHotbarPick(ee, Pe) {
          const Ne = this.hotbarPick;
          if (!Ne) return !1;
          const Me = ee.wasPressed((0, Qe.i)("inventoryPrimary")) || ee.wasPressed((0, Qe.i)("inventoryHotbarSwap"));
          if (!Me && !ee.wasPressed((0, Qe.i)("inventoryClose")) && !Pe.isHolding()) return !(ee.wasPressed((0, Qe.i)("inventory")) && eN());
          const qe = this.focusTarget;
          Me && "hotbar" === (null === qe || void 0 === qe ? void 0 : qe.panel) && null !== qe.idx && qe.idx !== Ne.idx && (Pe.swapWithHotbar(qe.idx, Ne.idx), this.afterAction()), this.hotbarPick = null;
          const ye = Ne.element.isConnected ? this.getTargets().byElement.get(Ne.element) : void 0;
          return ye && this.setFocus(ye), !0
        }
        startHotbarPick(ee) {
          var Pe;
          const {
            targets: Ne,
            byElement: Me
          } = this.getTargets(), qe = document.querySelector(IP), ye = null !== (Pe = qe && Me.get(qe)) && void 0 !== Pe ? Pe : Ne.find((ee => "hotbar" === ee.panel));
          ye && this.focused && (this.hotbarPick = {
            idx: ee,
            element: this.focused
          }, this.setFocus(ye))
        }
        focusKey() {
          return this.focused ? NP(this.focused) : null
        }
        handleDrop(ee, Pe, Ne) {
          const Me = (0, Qe.i)("inventoryDrop");
          if (ee.wasPressed(Me)) {
            const ee = (qe = this.focusContext(Ne)).holding ? {
              kind: "held"
            } : "slot" === qe.kind && qe.slotHasItem && null !== qe.idx ? {
              kind: "slot",
              idx: qe.idx
            } : null;
            return void(ee && (this.dropFrom(ee, !1, Ne), this.dropLatch.press(ee, this.focusKey(), Pe, ue.d[(0, Re.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var qe;
          const ye = this.dropLatch.update(ee.isHeld(Me), this.focusKey(), Pe);
          ye && ((ee, Pe, Ne) => "held" === ee.kind ? Pe : !Pe && Ne(ee.idx))(ye, Ne.isHolding(), Ne.hasItemAt) && (this.dropFrom(ye, !0, Ne), this.afterAction())
        }
        dropFrom(ee, Pe, Ne) {
          "held" === ee.kind ? Ne.dropHeld(Pe, this.slotPoint()) : Ne.dropSlot(ee.idx, Pe)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ee => {
            const Pe = tP(ee);
            return {
              clientX: Pe.x,
              clientY: Pe.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ee, Pe, Ne, Me) {
          const qe = Pe.idx,
            ye = Pe.actionElement;
          switch (ye && PN.has(ee) && (0, He.v)(ye), ee) {
            case "slotPrimary":
              Me.primary(qe, this.slotPoint());
              break;
            case "slotSecondary":
              Me.secondary(qe, this.slotPoint());
              break;
            case "slotQuickMove":
              Me.quickMove(qe, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(qe);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Pe.press, "pressPrimary" === ee ? "primary" : "secondary", Ne);
              break;
            case "click":
              (0, Be.m)(ye, (0, Be.w)(ye));
              break;
            case "openKeyboard":
              (0, Be.J)(ye) && (0, Be.G)(ye);
              break;
            case "pressBack":
              Pe.press.back();
              break;
            case "cancel":
              Me.cancel();
              break;
            case "close":
              return this.releasePress(), void Me.close()
          }
          this.afterAction()
        }
        startPress(ee, Pe, Ne) {
          this.releasePress(), ee.press(Pe) && (this.activePress = {
            handlers: ee,
            button: Ne,
            target: DP(this.focused)
          })
        }
        releasePress() {
          var ee, Pe, Ne;
          null === (ee = this.activePress) || void 0 === ee || null === (Pe = (Ne = ee.handlers).release) || void 0 === Pe || Pe.call(Ne), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ee) {
          ((ee, Pe) => {
            var Ne, Me, qe, ye, Ye, te;
            return ee.showing === Pe.showing && ee.kind === Pe.kind && ee.holding === Pe.holding && ee.slotHasItem === Pe.slotHasItem && (null === (Ne = ee.pressHints) || void 0 === Ne ? void 0 : Ne.primary) === (null === (Me = Pe.pressHints) || void 0 === Me ? void 0 : Me.primary) && (null === (qe = ee.pressHints) || void 0 === qe ? void 0 : qe.secondary) === (null === (ye = Pe.pressHints) || void 0 === ye ? void 0 : ye.secondary) && (null === (Ye = ee.pressHints) || void 0 === Ye ? void 0 : Ye.back) === (null === (te = Pe.pressHints) || void 0 === te ? void 0 : te.back) && ee.hasCategories === Pe.hasCategories && ee.hasList === Pe.hasList && ee.openButtonCloses === Pe.openButtonCloses && ee.steppingSlots === Pe.steppingSlots && ee.hotbarPicking === Pe.hotbarPicking && ee.quickMoveToHotbar === Pe.quickMoveToHotbar && ee.dropStackHold === Pe.dropStackHold
          })(ee, this.state) || (this.state = ee, se.l.Dx(EP.c, ee))
        }
      },
      yN = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var YN = Ne(12667),
      tN = Ne(449),
      lN = Ne(2197),
      sN = Ne(1381),
      QN = Ne(1389),
      xN = Ne(2676),
      RN = Ne(12669),
      LN = Ne(4286),
      mN = Ne(12148);
    const hN = "[data-pad-secondary]",
      uN = ee => ee instanceof HTMLElement && (0, ae.m)(ee) && !(0, ae.t)(ee),
      HN = ee => {
        const Pe = ee.querySelector(hN);
        if (Pe && uN(Pe)) return Pe;
        for (const qe of null !== (Ne = null === (Me = ee.parentElement) || void 0 === Me ? void 0 : Me.children) && void 0 !== Ne ? Ne : []) {
          var Ne, Me;
          if (qe !== ee && qe.matches(hN) && uN(qe)) return qe
        }
        return null
      },
      XN = (ee, Pe, Ne, Me) => Math.max(0, Math.max(ee, Ne) - Math.min(Pe, Me)),
      dN = (ee, Pe, Ne, Me) => Math.max(0, Math.min(Pe, Me) - Math.max(ee, Ne)),
      VN = (ee, Pe, Ne) => {
        const Me = (ee.left + ee.right) / 2,
          qe = (ee.top + ee.bottom) / 2,
          ye = (Pe.left + Pe.right) / 2,
          Ye = (Pe.top + Pe.bottom) / 2;
        if ("Left" === Ne || "Right" === Ne) {
          const te = "Right" === Ne ? 1 : -1;
          return {
            forwardGap: "Right" === Ne ? Pe.left - ee.right : ee.left - Pe.right,
            centreForward: (ye - Me) * te,
            sidewaysGap: XN(ee.top, ee.bottom, Pe.top, Pe.bottom),
            sidewaysOverlap: dN(ee.top, ee.bottom, Pe.top, Pe.bottom),
            centreSideways: Math.abs(Ye - qe),
            startSideways: Math.abs(Pe.top - ee.top),
            fromSidewaysSize: ee.bottom - ee.top,
            toSidewaysSize: Pe.bottom - Pe.top,
            toLength: Pe.right - Pe.left
          }
        }
        const te = "Down" === Ne ? 1 : -1;
        return {
          forwardGap: "Down" === Ne ? Pe.top - ee.bottom : ee.top - Pe.bottom,
          centreForward: (Ye - qe) * te,
          sidewaysGap: XN(ee.left, ee.right, Pe.left, Pe.right),
          sidewaysOverlap: dN(ee.left, ee.right, Pe.left, Pe.right),
          centreSideways: Math.abs(ye - Me),
          startSideways: Math.abs(Pe.left - ee.left),
          fromSidewaysSize: ee.right - ee.left,
          toSidewaysSize: Pe.right - Pe.left,
          toLength: Pe.bottom - Pe.top
        }
      },
      FN = ee => ee.centreForward > .5 && ee.forwardGap >= -ee.toLength / 2,
      SN = ee => {
        const Pe = ee.sidewaysOverlap > 0 ? 0 : 2 * ee.fromSidewaysSize,
          Ne = ee.fromSidewaysSize > 1.5 * ee.toSidewaysSize ? ee.startSideways : ee.centreSideways;
        return Math.max(0, ee.forwardGap) + 3 * ee.sidewaysGap + Pe + .1 * Ne
      },
      ZN = (ee, Pe) => dN(ee.top, ee.bottom, Pe.top, Pe.bottom) > 0 || Pe.bottom - Pe.top > Pe.right - Pe.left,
      jN = (ee, Pe, Ne, Me, qe, ye) => {
        const Ye = qe ? zN(ee, Pe, Ne, qe) : new Set,
          te = kN(ee, Pe, Ne, Ye);
        return te < 0 && Ye.size > 0 && ye ? KN(ee, Pe, Ne, ye) : Me && te >= 0 ? WN(ee, Pe, Ne, Me, te, Ye) : te
      },
      KN = (ee, Pe, Ne, Me) => {
        const qe = new Set,
          ye = kN(ee, Pe, "Up", qe) >= 0,
          Ye = kN(ee, Pe, "Down", qe) >= 0,
          te = new Set;
        return Pe.forEach(((Pe, Ne) => {
          const qe = Pe.top + Pe.bottom < ee.top + ee.bottom;
          Me[Ne] && !(qe ? ye : Ye) || te.add(Ne)
        })), kN(ee, Pe, Ne, te)
      },
      zN = (ee, Pe, Ne, Me) => {
        const qe = new Set;
        return "Left" !== Ne && "Right" !== Ne || Pe.forEach(((Pe, Ne) => {
          Me[Ne] && dN(ee.top, ee.bottom, Pe.top, Pe.bottom) <= 0 && qe.add(Ne)
        })), qe
      },
      WN = (ee, Pe, Ne, Me, qe, ye) => {
        const Ye = VN(ee, Pe[qe], Ne).forwardGap;
        let te = qe,
          le = Me[qe],
          se = 1 / 0;
        return Pe.forEach(((Pe, Qe) => {
          const xe = Me[Qe];
          if (ye.has(Qe) || xe < le || xe === le && te === qe) return;
          const Re = VN(ee, Pe, Ne);
          if (!FN(Re) || Re.forwardGap < 0 || Re.forwardGap >= Ye) return;
          const Le = SN(Re);
          (xe > le || Le < se) && (te = Qe, le = xe, se = Le)
        })), te
      },
      kN = (ee, Pe, Ne, Me) => {
        let qe = -1,
          ye = 1 / 0;
        if (Pe.forEach(((Pe, Ye) => {
            const te = ((ee, Pe, Ne) => {
              const Me = VN(ee, Pe, Ne);
              if (!FN(Me)) return null;
              const qe = Math.max(0, Me.forwardGap);
              return Me.sidewaysOverlap <= 0 && Me.sidewaysGap > 2 * (qe + 1) ? null : SN(Me)
            })(ee, Pe, Ne);
            null !== te && te < ye && !Me.has(Ye) && (ye = te, qe = Ye)
          })), qe < 0) return -1;
        const Ye = Pe[qe],
          te = VN(ee, Ye, Ne).forwardGap;
        let le = te,
          se = qe;
        return Pe.forEach(((Pe, ye) => {
          if (ye === qe || Me.has(ye) || !((ee, Pe, Ne) => {
              const Me = "Left" === Ne || "Right" === Ne,
                qe = Me ? dN(ee.top, ee.bottom, Pe.top, Pe.bottom) : dN(ee.left, ee.right, Pe.left, Pe.right),
                ye = Me ? Math.min(ee.bottom - ee.top, Pe.bottom - Pe.top) : Math.min(ee.right - ee.left, Pe.right - Pe.left);
              return qe > 0 && qe >= ye / 2
            })(Pe, Ye, Ne)) return;
          const Qe = VN(ee, Pe, Ne);
          FN(Qe) && Qe.forwardGap + Qe.toLength <= te + 1 && Qe.forwardGap < le && (le = Qe.forwardGap, se = ye)
        })), se
      },
      DN = (ee, Pe) => {
        let Ne = -1,
          Me = 1 / 0;
        return Pe.forEach(((Pe, qe) => {
          const ye = Math.max(Pe.left - ee.x, 0, ee.x - Pe.right),
            Ye = Math.max(Pe.top - ee.y, 0, ee.y - Pe.bottom),
            te = Math.hypot(ye, Ye);
          te < Me && (Me = te, Ne = qe)
        })), Ne
      },
      JN = (ee, Pe) => {
        const Ne = Math.min(ee.bottom - ee.top, Pe.bottom - Pe.top) / 2;
        return Math.abs(ee.top - Pe.top) > Ne ? ee.top - Pe.top : ee.left - Pe.left
      },
      vN = ee => {
        let Pe = -1;
        for (let Ne = 0; Ne < ee.length; Ne++)(Pe < 0 || JN(ee[Ne], ee[Pe]) < 0) && (Pe = Ne);
        return Pe
      };
    var pN = Ne(2336),
      AN = Ne(12677),
      nN = Ne(12685);
    const UN = ee => {
        if ("death" !== ee || "inGame" !== le.d.get("gameState") || "off" === (0, Re.g)().quickChat || null === (0, pN.d)()) return !1;
        const Pe = (0, Qe.i)("chat");
        return Pe !== (0, Qe.i)("menuConfirm") && Pe !== (0, Qe.i)("menuBack")
      },
      wN = new AN.e;
    var EN = Ne(6681),
      TN = Ne(12690),
      oN = Ne(12697);
    const gN = ee => {
        let Pe = null;
        for (const Ne of ee.querySelectorAll("[data-pad-tabs]"))(0, ae.m)(Ne) && (!Pe || Number(Ne.dataset.padTabs) < Number(Pe.dataset.padTabs)) && (Pe = Ne);
        return Pe
      },
      GN = (ee, Pe, Ne, Me) => {
        ee.focusWhenFound((() => {
          const qe = ee.pickInitial(Pe);
          if (qe && !Ne.has(qe) && (null === Me || void 0 === Me || !Me.contains(qe))) return qe;
          const ye = ((ee, Pe) => {
              const Ne = Pe => ee.getEnabledCandidates(Pe).filter((ee => !ee.closest("[data-pad-tabs]")));
              for (const Me of (0, ae.f)(Pe)) {
                const ee = Ne(Me);
                if (ee.length > 0) return ee
              }
              return Ne(Pe)
            })(ee, Pe).filter((ee => !Ne.has(ee))),
            Ye = vN(ye.map((ee => ee.getBoundingClientRect())));
          return Ye >= 0 ? ye[Ye] : null
        }), 3e3)
      },
      rN = (ee, Pe, Ne, Me) => {
        var qe;
        const ye = ((ee, Pe) => {
          if (0 === ee.length) return null;
          const Ne = ee.findIndex((ee => "true" === ee.dataset.padSelected));
          return Ne < 0 ? Pe > 0 ? ee[0] : ee[ee.length - 1] : ee[(Ne + Pe + ee.length) % ee.length]
        })([...Ne.querySelectorAll("[data-pad-tab]")].filter((ee => (0, ae.m)(ee) && !(0, ae.t)(ee))), Me);
        if (!ye) return;
        const Ye = null !== (qe = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== qe ? qe : null,
          te = !(null === Ye || void 0 === Ye || !Ye.isConnected) && Ne.contains(Ye),
          le = ee && !te ? new Set(ee.getEnabledCandidates(Pe)) : null;
        (0, Be.e)(ye), ee && (le ? GN(ee, Pe, le, Ne) : ee.setFocus(ye, {
          byUser: !0
        }))
      },
      BN = ee => {
        var Pe;
        const Ne = Ae(null !== (Pe = We(ee, "x")) && void 0 !== Pe ? Pe : ee),
          Me = (0, ae.d)(ee).filter((ee => !(0, ae.t)(ee))),
          qe = Me.filter((ee => ne(ee.getBoundingClientRect(), Ne)));
        return (qe.length > 0 ? qe : Me).sort(((ee, Pe) => JN(ee.getBoundingClientRect(), Pe.getBoundingClientRect())))
      },
      CN = (ee, Pe, Ne) => {
        const Me = [...Pe.querySelectorAll("[data-pad-row]")].filter(ae.m),
          qe = ee.getFocused(),
          ye = qe ? Me.findIndex((ee => ee.contains(qe))) : -1;
        let Ye = 0,
          te = Ne > 0 ? 0 : Me.length - 1;
        if (ye >= 0 && qe) Ye = Math.max(0, BN(Me[ye]).indexOf(qe)), te = ye + Ne;
        else if (qe) {
          const ee = qe.getBoundingClientRect(),
            Pe = Me.map((Pe => {
              const Me = Pe.getBoundingClientRect();
              return Ne > 0 ? Me.top >= ee.top : Me.bottom <= ee.bottom
            }));
          te = Ne > 0 ? Pe.indexOf(!0) : Pe.lastIndexOf(!0)
        }
        for (let le = te; le >= 0 && le < Me.length; le += Ne) {
          const Pe = BN(Me[le]);
          if (Pe.length > 0) return void ee.setFocus(Pe[Math.min(Ye, Pe.length - 1)], {
            byUser: !0
          })
        }
      },
      fN = (ee, Pe, Ne) => {
        var Me, qe;
        const ye = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.getFocused()) && void 0 !== Me ? Me : null,
          Ye = null !== ye && void 0 !== ye && ye.closest("[data-pad-row]") ? "x" : "y",
          te = null !== (qe = ye ? We(ye, Ye, Pe) : null) && void 0 !== qe ? qe : De(Pe, Ye);
        if (!te) return;
        const le = ye ? (0, Be.w)(ye) : null;
        if (pe(te, Ye, Ne * ("y" === Ye ? te.clientHeight : te.clientWidth) * .85), !ee || !le) return;
        const se = Ae(te),
          Qe = ee.getEnabledCandidates(Pe).filter((ee => te.contains(ee) && ne(ee.getBoundingClientRect(), se))),
          xe = DN(le, Qe.map((ee => ee.getBoundingClientRect())));
        xe >= 0 && ee.setFocus(Qe[xe], {
          scroll: !1,
          byUser: !0
        })
      };
    let IN = null;
    const iN = (ee, Pe) => {
        var Ne, Me;
        const qe = Pe.querySelector("[data-pad-friends-column]"),
          ye = ee.getFocused();
        if (!qe || !ye || !qe.contains(ye)) return !1;
        const Ye = ee.getEnabledCandidates(Pe).filter((ee => !qe.contains(ee))),
          te = DN((0, Be.w)(ye), Ye.map((ee => ee.getBoundingClientRect()))),
          le = null === (Ne = IN) || void 0 === Ne ? void 0 : Ne.deref();
        return ee.setFocus(null !== le && void 0 !== le && le.isConnected ? le : null !== (Me = Ye[te]) && void 0 !== Me ? Me : null, {
          byUser: !0
        }), !0
      },
      ON = ee => {
        const Pe = (0, Qe.i)(ee);
        return (0, me.E)(Pe) || mN.r.some((ee => (0, Qe.i)(ee) === Pe)) ? null : Pe
      },
      cN = (ee, Pe) => {
        const Ne = ON(Pe);
        return null !== Ne && ee.wasPressed(Ne)
      },
      aN = () => ((0, YN.d)(), (0, oN.c)("padMenuShortcut")),
      bN = () => (0, RN.g)(le.d.get("gameState"), {
        lobbyLeaderboardInfo: xN.b.get("lobbyLeaderboardInfo"),
        lobbyManage: xN.b.get("lobbyManage")
      }),
      eM = ee => null !== ee.closest(".Dropdown-root") || null !== ee.querySelector(".Dropdown-root.is-open"),
      PM = ee => null !== (0, TN.b)() && "popup" !== ee.layer.kind && !gN(ee.root) && !eM(ee.root),
      NM = (0, he.e)(me._),
      MM = (0, he.e)(me._),
      qM = (ee, Pe, Ne) => {
        if (((ee, Pe) => {
            const Ne = (0, Qe.i)("chat");
            return UN(Pe) && ee.isHeld(Ne) ? "hold" === wN.update(ee.wasPressed(Ne), ee.isHeld(Ne), performance.now(), ue.d[(0, Re.g)().tapHoldTime].wheelMs) && (xe.e.consumeButton(Ne), se.l.Dx(nN.o), !0) : (wN.release(), !1)
          })(Pe, Ne.layer.kind)) return !0;
        const Me = Ne.root;
        for (const [Ye, te] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Pe.wasPressed((0, Qe.i)(Ye))) {
            const Pe = eM(Me) ? null : gN(Me);
            if (Pe) rN(ee, Me, Pe, te);
            else if (PM(Ne)) {
              var qe;
              const Pe = ee ? new Set(ee.getEnabledCandidates(Me)) : null;
              null !== (qe = (0, TN.b)()) && void 0 !== qe && qe(te) && ee && Pe && GN(ee, Me, Pe, null)
            } else ee && CN(ee, Me, te);
            return !0
          } for (const [Ye, te, le] of [
            ["menuPageUp", -1, NM],
            ["menuPageDown", 1, MM]
          ]) {
          const Ne = (0, Qe.i)(Ye);
          if (Pe.wasPressed(Ne) && le.reset(), le.update(Pe.isHeld(Ne), performance.now())) return fN(ee, Me, te), !0
        }
        const ye = "popup" === Ne.layer.kind;
        if (cN(Pe, "pause")) return ye || (0, lN.u)() && "menu" !== Ne.layer.kind || (0, EN.i)(aN()), !0;
        if (cN(Pe, "leaderboard")) {
          if ("home" === Ne.layer.kind)(ee => {
            const Pe = [...ee.querySelectorAll("[data-pad-notifications]")].find(ae.m);
            Pe && (0, Be.e)(Pe)
          })(Me);
          else if (!ye) {
            const Pe = bN(),
              Ne = Pe ? (0, LN.u)() : null,
              qe = ee && Pe && null === Ne && (0, QN.m)(sN.h.stack()) ? new Set(ee.getEnabledCandidates(Me)) : null;
            (0, lN.U)(aN(), Pe, Ne), ee && qe && GN(ee, Me, qe, null)
          }
          return !0
        }
        return !1
      },
      yM = (ee, Pe, Ne) => {
        if (qM(ee, Pe, Ne)) return !0;
        const Me = "home" === Ne.layer.kind;
        if (Pe.wasPressed((0, Qe.i)("menuSecondary"))) {
          const Pe = ee.getFocused(),
            qe = Pe ? HN(Pe) : null;
          if (qe) return (0, Be.e)(qe), !0;
          if (Me) {
            const Pe = Ne.root.querySelector("[data-pad-search] input");
            return Pe && (0, ae.q)(Pe, Ne.root) ? (ee.setFocus(Pe, {
              byUser: !0
            }), (0, Be.e)(Pe)) : le.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Me || !cN(Pe, "inventory")) && (((ee, Pe) => {
          var Ne, Me;
          const qe = Pe.querySelector("[data-pad-friends-column]");
          if (!qe || !(0, ae.m)(qe)) return void(0, lN.Q)((0, oN.c)("padMenuShortcut"), tN.k.SOCIAL);
          if (iN(ee, Pe)) return;
          const ye = null !== (Ne = null === (Me = qe.querySelector("[data-pad-friends-start]")) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : -1 / 0,
            Ye = ee.getEnabledCandidates(qe),
            te = Ye.filter((ee => ee.getBoundingClientRect().top >= ye)),
            le = te.length > 0 ? te : Ye,
            se = vN(le.map((ee => ee.getBoundingClientRect())));
          ee.setFocus(se >= 0 ? le[se] : null, {
            byUser: !0
          })
        })(ee, Ne.root), !0)
      },
      YM = ee => {
        var Pe, Ne, Me;
        const qe = (0, Be.z)(ee);
        if (null !== qe) return qe;
        const ye = (null !== (Pe = null !== (Ne = null !== (Me = ee.getAttribute("aria-label")) && void 0 !== Me ? Me : ee.getAttribute("title")) && void 0 !== Ne ? Ne : ee.textContent) && void 0 !== Pe ? Pe : "").replace(/\s+/g, " ").trim();
        return ye ? `${ee.tagName}:${ye.slice(0,100)}` : null
      };
    class tM {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ee) {
        const Pe = this.history.indexOf(ee);
        if (Pe >= 0) {
          for (const ee of this.history.splice(Pe + 1)) this.remembered.delete(ee);
          return !0
        }
        return this.remembered.delete(ee), this.history.push(ee), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ee) {
        this.remembered.delete(ee);
        const Pe = this.history.indexOf(ee);
        Pe >= 0 && this.history.splice(Pe, 1)
      }
      remember(ee, Pe, Ne, Me) {
        const qe = YM(Pe),
          ye = (0, Be.z)(Pe),
          Ye = null !== ye && ((ee, Pe) => {
            let Ne = 0;
            for (const Me of ee.querySelectorAll("[data-pad-key], [href]"))
              if ((Me.getAttribute("data-pad-key") === Pe || Me.getAttribute("href") === Pe) && (Ne++, Ne > 1)) return !0;
            return !1
          })(Ne, ye) ? Math.max(0, this.twins(Me(), ye).indexOf(Pe)) : 0;
        this.remembered.set(ee, {
          element: new WeakRef(Pe),
          identity: qe,
          ordinal: Ye
        })
      }
      has(ee) {
        return this.remembered.has(ee)
      }
      recall(ee, Pe) {
        var Ne, Me;
        const qe = this.remembered.get(ee);
        if (!qe) return null;
        const ye = qe.element.deref();
        if (ye && Pe.includes(ye)) return ye;
        if (null === qe.identity) return null;
        const Ye = this.twins(Pe, qe.identity);
        return null !== (Ne = null !== (Me = Ye[qe.ordinal]) && void 0 !== Me ? Me : Ye[0]) && void 0 !== Ne ? Ne : null
      }
      twins(ee, Pe) {
        return ee.filter((ee => YM(ee) === Pe))
      }
    }
    var lM = Ne(12704);
    const sM = () => {
        var ee, Pe;
        return null !== (ee = null === (Pe = (0, lM.c)()) || void 0 === Pe ? void 0 : Pe.root) && void 0 !== ee ? ee : null
      },
      QM = ee => ee ? {
        ...ee,
        root: sM()
      } : null;
    let xM = null,
      RM = null,
      LM = (0, Re.g)().menuNavigation,
      mM = null;
    const hM = new Fe;
    let uM = null;
    se.l.subscribe(Re.f, (() => {
      const ee = (0, Re.g)().menuNavigation;
      ee !== LM && (LM = ee, xM = null, RM = null)
    }));
    const HM = () => {
        var ee;
        return null !== (ee = xM) && void 0 !== ee ? ee : (0, Re.g)().menuNavigation
      },
      XM = ee => {
        if (SM()) {
          if (mM = QM(ee), "hybrid" === HM()) return hM.lock(), void(RM = RM ? null : sM());
          xM = "focus" === HM() ? "cursor" : "focus"
        }
      },
      dM = () => {
        const ee = mM;
        return mM = null, ee
      };
    let VM = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const FM = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ne = VM.root === ee,
          Me = Ne ? VM.firstSeenMs : Pe,
          qe = VM.has || Pe - Me > 1e3;
        return (!Ne || !qe || Pe - VM.atMs > 250) && (VM = {
          root: ee,
          firstSeenMs: Me,
          atMs: Pe,
          has: (0, ae.j)(ee)
        }), VM.has
      },
      SM = () => {
        const ee = sM();
        return null !== ee && FM(ee)
      },
      ZM = () => {
        const ee = (0, lM.c)();
        return RM && (null === ee || void 0 === ee ? void 0 : ee.root) !== RM && (RM = null), (ee => {
          let {
            mode: Pe,
            hasLayer: Ne,
            hasCandidates: Me,
            hybridCursorEngaged: qe
          } = ee;
          return Ne ? "cursor" !== Pe && Me() ? "hybrid" === Pe && qe ? "cursor" : "focus" : "cursor" : null
        })({
          mode: HM(),
          hasLayer: null !== ee,
          hasCandidates: () => null !== ee && FM(ee.root),
          hybridCursorEngaged: null !== RM
        })
      },
      jM = () => "hybrid" === HM() && SM(),
      KM = "pad-focused";
    var zM = Ne(7042),
      WM = Ne(10280);
    const kM = "[data-pad-destructive]",
      DM = `${kM}, [data-pad-back]`,
      JM = ee => ({
        rect: ee.getBoundingClientRect(),
        destructive: ee.matches(kM),
        closes: null !== ee.closest("[data-pad-close-button]"),
        unavailable: ee.matches("[data-pad-unavailable]")
      }),
      vM = ee => {
        let {
          destructive: Pe,
          closes: Ne,
          unavailable: Me
        } = ee;
        return Pe ? Ne ? 2 : 3 : Me ? 1 : 0
      },
      pM = ee => {
        let Pe = -1;
        for (let Ne = 0; Ne < ee.length; Ne++) {
          if (Pe < 0) {
            Pe = Ne;
            continue
          }
          const Me = ee[Ne],
            qe = ee[Pe];
          vM(Me) === vM(qe) ? JN(Me.rect, qe.rect) < 0 && (Pe = Ne) : vM(Me) < vM(qe) && (Pe = Ne)
        }
        return Pe
      },
      AM = "[data-pad-tabs]",
      nM = "[data-pad-tab]",
      UM = (ee, Pe) => {
        const Ne = ee.querySelector(`${nM}[data-pad-selected='true']`);
        return Ne && Pe.includes(Ne) ? Ne : null
      },
      wM = (ee, Pe) => {
        for (let Ne = ee.parentElement; Ne && Pe.contains(Ne); Ne = Ne.parentElement)
          for (const Pe of Ne.querySelectorAll("[data-pad-tab-panel]"))
            if (!Pe.contains(ee)) return Pe;
        return null
      };
    class EM {
      constructor() {
        this.contentReturn = null
      }
      redirect(ee, Pe, Ne, Me) {
        var qe, ye;
        const Ye = ee.closest(AM),
          te = Pe.closest(AM);
        var le;
        if (te && te !== Ye) return Ye || (this.contentReturn = new WeakRef(ee)), null !== (le = UM(te, Ne)) && void 0 !== le ? le : Pe;
        const se = Ye && !te ? wM(Ye, Me) : null;
        if (null === se || void 0 === se || !se.contains(Pe)) return Pe;
        const Qe = null === (qe = this.contentReturn) || void 0 === qe ? void 0 : qe.deref();
        return Qe && se.contains(Qe) && Ne.includes(Qe) ? Qe : null !== (ye = this.pickRegionStart(se, We(Pe, "y", Me), Ne)) && void 0 !== ye ? ye : Pe
      }
      findTabContent(ee, Pe, Ne) {
        const Me = ee.closest(AM);
        if (!Me || !ee.matches(nM) || Me.contains(Pe)) return null;
        const qe = wM(Me, Ne);
        return null !== qe && void 0 !== qe && qe.contains(Pe) ? qe : null
      }
      pickContentStart(ee, Pe, Ne) {
        return this.contentReturn = null, this.pickRegionStart(ee, We(ee, "y", Ne), Pe)
      }
      backToStrip(ee, Pe, Ne) {
        if (ee.closest(AM)) return null;
        const Me = gN(Ne);
        for (const ye of Ne.querySelectorAll(AM)) {
          var qe;
          if (Number(ye.dataset.padTabs) <= 1 || ye === Me) continue;
          const Ye = UM(ye, Pe);
          if (Ye && null !== (qe = wM(ye, Ne)) && void 0 !== qe && qe.contains(ee)) return this.contentReturn = new WeakRef(ee), Ye
        }
        return null
      }
      pickRegionStart(ee, Pe, Ne) {
        const Me = Ae(Pe),
          qe = ee => {
            const Pe = Ne.filter((Pe => ee.contains(Pe) && !Pe.closest(AM) && ne(Pe.getBoundingClientRect(), Me))),
              qe = pM(Pe.map(JM));
            return qe >= 0 ? Pe[qe] : null
          };
        for (const ye of (0, ae.f)(ee)) {
          const ee = qe(ye);
          if (ee) return ee
        }
        for (const ye of ee.querySelectorAll(AM)) {
          const ee = UM(ye, Ne);
          if (ee) return ee
        }
        return qe(ee)
      }
    }
    const TM = "[data-pad-default-focus], .Dropdown-option.is-selected",
      oM = ".Dropdown-root.is-open > .Dropdown-menu",
      gM = "[data-pad-no-step-in]",
      GM = "[data-pad-tabs]",
      rM = "[data-pad-press-area]",
      BM = ee => {
        let Pe = ee;
        for (let Ne = 0; Pe && Ne <= 4; Ne++, Pe = Pe.parentElement) {
          const Ne = Pe.querySelector(".CircleInfo");
          if (Ne) return Pe === ee || Pe.querySelectorAll(ae.c).length <= 1 ? Ne : null;
          if (Pe !== ee && Pe.querySelectorAll(ae.c).length > 1) return null
        }
        return null
      },
      CM = (ee, Pe, Ne) => {
        (0, Be.n)(ee, Pe, Ne);
        const Me = null !== ee && void 0 !== ee && ee.isConnected ? BM(ee) : null,
          qe = BM(Pe);
        Me !== qe && (0, Be.n)(Me, qe, qe ? (0, Be.w)(qe) : Ne, {
          leaveBelow: ee,
          enterBelow: Pe
        })
      },
      fM = ee => ee.getBoundingClientRect(),
      IM = (ee, Pe, Ne) => {
        const Me = new Set(Ne);
        for (let qe = ee; qe; qe = qe === Pe ? null : qe.parentElement)
          if (Me.has(qe)) return qe;
        return null
      },
      iM = (ee, Pe) => !ee.root || ee.root === Pe || Pe.matches(oM) && ee.root.contains(Pe);
    const OM = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new tM, this.tabStripNav = new EM, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, he.e)(me.r), this.dpadRepeats = new Map(me.y.map((ee => [ee, (0, he.e)(me.C)]))), this.stickRepeat = new me.c((0, he.e)(me.cb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ee = xe.e.register({
            name: "focus",
            isActive: () => (0, Le.j)() && "focus" === ZM(),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ee => (0, xe.h)(ee) || ee === (0, Qe.i)("menuConfirm") && (0, Be.C)((0, Le.c)())
          }),
          Pe = (0, lM.f)((ee => {
            const Pe = (0, lM.j)(ee);
            null === ee.memoryKey && this.memory.forget(Pe), Pe === this.layerKey && (this.layerKey = null)
          }));
        let Ne = -1 / 0;
        const Me = Ye.i.onFrame((ee => {
            (0, Le.j)() || ee.timestampMs - Ne < 100 || (Ne = ee.timestampMs, (0, lM.c)())
          })),
          qe = ee => {
            ee.isTrusted && ee.target instanceof Element && Ye.i.getActivePad() && this.noteChosenStop(ee.target)
          };
        return document.addEventListener("click", qe, !0), () => {
          ee(), Pe(), Me(), document.removeEventListener("click", qe, !0), this.deactivate()
        }
      }
      noteChosenStop(ee) {
        var Pe, Ne;
        const Me = (0, lM.c)();
        if (!Me || !Me.root.contains(ee)) return;
        const qe = null !== (Pe = null === (Ne = ee.closest(".Dropdown-root")) || void 0 === Ne ? void 0 : Ne.querySelector(".Dropdown-control")) && void 0 !== Pe ? Pe : ee,
          ye = IM(qe, Me.root, this.getEnabledCandidates(Me.root));
        if (!ye) return;
        const Ye = (0, lM.j)(Me.layer);
        Ye === this.layerKey && Me.root === this.layerRoot || this.beginLayer(Me, Ye), this.wasActive ? this.setFocus(ye, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = ye, this.lastFocusedCentre = (0, Be.w)(ye), this.rememberFocus(ye), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      deactivate() {
        var ee;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ee of this.dpadRepeats.values()) ee.reset();
          this.stickRepeat.reset(), null !== (ee = this.focused) && void 0 !== ee && ee.isConnected && CM(this.focused, null, (0, Be.w)(this.focused)), this.notify()
        }
      }
      setFocus(ee) {
        var Pe;
        let {
          scroll: Ne = !0,
          byUser: Me = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Me && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ee === this.focused) return;
        const qe = null !== (Pe = this.focused) && void 0 !== Pe && Pe.isConnected ? this.focused : null;
        if (this.focused = ee, ee) {
          Ne && (ee.classList.add(KM), ee.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Me && ((ee, Pe) => {
            const Ne = Pe.closest("[data-pad-friends-column]");
            Ne && ee && !Ne.contains(ee) && (IN = new WeakRef(ee))
          })(qe, ee);
          const Pe = (0, Be.w)(ee);
          this.lastFocusedCentre = Pe, this.movedInLayer && this.rememberFocus(ee), CM(qe, ee, Pe), "false" === ee.getAttribute("aria-pressed") && ee.closest("[data-pad-select-on-focus]") && (0, Be.e)(ee)
        } else qe && CM(qe, null, (0, Be.w)(qe));
        this.notify()
      }
      rememberFocus(ee) {
        const Pe = this.layerRoot;
        this.layerKey && Pe && this.memory.remember(this.layerKey, ee, Pe, (() => this.getEnabledCandidates(Pe)))
      }
      noteCursorActivation(ee) {
        const Pe = (0, lM.c)();
        if (!Pe || !Pe.root.contains(ee)) return;
        const Ne = this.getEnabledCandidates(Pe.root),
          Me = new Set(Ne);
        let qe = ee;
        for (; qe && !Me.has(qe);) qe = qe === Pe.root ? null : qe.parentElement;
        if (!(qe instanceof HTMLElement)) return;
        const ye = (0, lM.j)(Pe.layer);
        this.memory.enter(ye), this.memory.remember(ye, qe, Pe.root, (() => Ne))
      }
      notePageEnteredByCursor(ee) {
        return this.memory.enter(ee)
      }
      recallStop(ee, Pe) {
        return this.findRemembered(ee, Pe)
      }
      focusWhenFound(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ee,
          untilMs: performance.now() + Pe,
          holdWhile: Ne
        }
      }
      getEnabledCandidates(ee) {
        return (0, ae.d)(ee).filter((ee => !(0, ae.t)(ee)))
      }
      onFrame(ee) {
        var Pe;
        const Ne = (0, lM.c)();
        if (!Ne) return;
        const Me = null !== (Pe = this.findOpenDropdown(Ne)) && void 0 !== Pe ? Pe : Ne,
          qe = performance.now(),
          ye = (0, lM.j)(Me.layer);
        if (ye !== this.layerKey || Me.root !== this.layerRoot) {
          const Pe = this.focused;
          if (null !== this.layerKey && Me.root === this.layerRoot && Pe && (0, ae.q)(Pe, Me.root)) this.continueLayer(ye, Pe), this.wasActive || this.resume(Me.root, qe);
          else {
            const Pe = !this.wasActive && !ee.wokeDevice,
              Ye = "death" === this.layerKind || Pe,
              te = this.enterLayer(Me, ye);
            "popup" !== Me.layer.kind || Me !== Ne || te ? "menu" === Me.layer.kind && Ye && "inGame" === le.d.get("gameState") && !(0, YN.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = qe + zM.b) : (this.pressGuardExtends = Pe, this.pressGuardUntilMs = qe + (Pe ? zM.b : Ye ? 500 : 250))
          }
        } else this.wasActive || this.resume(Me.root, qe);
        if (this.layerKind = Me.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ee.wokeDevice && this.focusPointedStop(Me.root), this.validateFocus(Me, qe), qe < this.pressGuardUntilMs && this.pressGuardExtends && (ee.wasPressed((0, Qe.i)("menuConfirm")) || ee.wasPressed((0, Qe.i)("menuBack"))) && (this.pressGuardUntilMs = qe + zM.b), qe >= this.pressGuardUntilMs && this.handleButtons(ee, Me)) return;
        const Ye = "hybrid" === HM();
        if (Ye && (ee => {
            const Pe = sM();
            return Pe !== uM && (uM = Pe, hM.lock()), hM.update(ee, (0, Re.g)().moveDeadzone)
          })(ee.leftStick)) return te = this.getHandoff(), mM = QM(te), RM = sM(), void xe.e.handOffHeldInput();
        var te;
        this.handleDirections(ee, Me, qe, !Ye), this.handleScroll(ee, Me)
      }
      findOpenDropdown(ee) {
        const Pe = ee.root.querySelector(oM);
        if (!Pe || !(0, ae.m)(Pe)) return null;
        let Ne = this.dropdownLayers.get(Pe);
        return Ne || (this.dropdownLayerCounter++, Ne = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ee.layer.kind,
          getRoot: () => Pe,
          close: () => {
            (0, Be.j)(Pe)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Pe, Ne)), {
          layer: Ne,
          root: Pe,
          order: ee.order
        }
      }
      focusPointedStop(ee) {
        const Pe = (0, Le.c)(),
          Ne = Pe ? document.elementFromPoint(Pe.x, Pe.y) : null;
        if (!Ne || !ee.contains(Ne)) return;
        const Me = IM(Ne, ee, this.getEnabledCandidates(ee));
        Me && this.setFocus(Me, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ee, Pe) {
        const Ne = this.beginLayer(ee, Pe),
          Me = dM();
        return Me && iM(Me, ee.root) ? (this.takeOver(ee.root, Me, this.enteredLayerAtMs), Ne) : (this.restoreLayerFocus(ee.root, Ne), Ne)
      }
      beginLayer(ee, Pe) {
        return this.layerKey = Pe, this.layerRoot = ee.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Pe)
      }
      restoreLayerFocus(ee, Pe) {
        const Ne = Pe && this.layerKey ? this.findRemembered(ee, this.layerKey) : null;
        this.restoredFromMemory = null !== Ne, this.setFocus(null !== Ne && void 0 !== Ne ? Ne : this.pickInitial(ee, {
          waitForContent: !0
        }))
      }
      continueLayer(ee, Pe) {
        this.layerKey = ee;
        const Ne = this.memory.enter(ee);
        this.restoreOnFocusLoss = Ne, this.movedInLayer && !Ne && this.rememberFocus(Pe)
      }
      resume(ee, Pe) {
        var Ne;
        const Me = dM();
        Me && iM(Me, ee) ? this.takeOver(ee, Me, Pe) : null !== (Ne = this.focused) && void 0 !== Ne && Ne.isConnected && CM(null, this.focused, (0, Be.w)(this.focused))
      }
      pickPreferred(ee) {
        var Pe;
        return null !== (Pe = this.layerKey ? this.findRemembered(ee, this.layerKey) : null) && void 0 !== Pe ? Pe : this.pickInitial(ee, {
          waitForContent: !0
        })
      }
      findRemembered(ee, Pe) {
        return this.memory.has(Pe) ? this.memory.recall(Pe, this.getEnabledCandidates(ee)) : null
      }
      getHandoff() {
        var ee, Pe, Ne;
        const Me = null !== (ee = this.focused) && void 0 !== ee && ee.isConnected ? this.focused : null,
          qe = null !== (Pe = this.layerRoot) && void 0 !== Pe && Pe.isConnected ? this.layerRoot : null;
        return {
          point: Me ? (0, Be.w)(Me) : null !== (Ne = this.lastFocusedCentre) && void 0 !== Ne ? Ne : this.getLayerStartPoint(qe),
          element: Me,
          direction: null
        }
      }
      getLayerStartPoint(ee) {
        if (!ee) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Pe = this.pickInitial(ee, {
          includeDisabled: !0
        });
        return (0, Be.w)(null !== Pe && void 0 !== Pe ? Pe : ee)
      }
      takeOver(ee, Pe, Ne) {
        const {
          element: Me,
          direction: qe,
          point: ye
        } = Pe, Ye = Me instanceof HTMLElement && (0, ae.q)(Me, ee) ? Me : null;
        if (!qe) {
          const Pe = this.focused;
          return Ye ? this.setFocus(Ye, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ee, ye), void(this.focused && this.focused === Pe && this.focused.isConnected && CM(null, this.focused, (0, Be.w)(this.focused)))
        }
        if (this.dpadRepeats.get(qe).update(!0, Ne), Ye) return this.setFocus(Ye, {
          scroll: !1,
          byUser: !0
        }), void this.move(ee, qe, Ne, !0);
        const te = this.getEnabledCandidates(ee),
          le = te.map(fM),
          se = jN(new DOMRect(ye.x, ye.y, 0, 0), le, qe),
          Qe = se >= 0 ? se : DN(ye, le);
        this.setFocus(Qe >= 0 ? te[Qe] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      focusNearest(ee, Pe) {
        const Ne = this.getEnabledCandidates(ee),
          Me = DN(Pe, Ne.map(fM));
        this.setFocus(Me >= 0 ? Ne[Me] : this.pickInitial(ee), {
          byUser: !0
        })
      }
      pickDefault(ee) {
        let {
          includeDisabled: Pe = !1,
          exclude: Ne = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Me = [...ee.querySelectorAll(TM)].filter((Me => (null === Ne || void 0 === Ne || !Ne.has(Me)) && (Pe ? (0, ae.w)(Me, ee) : (0, ae.q)(Me, ee)))),
          qe = pM(Me.map(JM));
        return qe >= 0 ? Me[qe] : null
      }
      pickNewAreaStart(ee, Pe) {
        const Ne = [...ee.querySelectorAll(rM)].filter(ae.m);
        for (const Me of [...(0, ae.f)(ee), ...Ne]) {
          if (Pe.has(Me)) continue;
          const ee = this.getEnabledCandidates(Me),
            Ne = pM(ee.map(JM));
          if (Ne >= 0) return ee[Ne]
        }
        return null
      }
      pickInitial(ee) {
        let {
          includeDisabled: Pe = !1,
          waitForContent: Ne = !1,
          enteredAtMs: Me = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const qe = this.pickDefault(ee, {
          includeDisabled: Pe
        });
        if (qe) return qe;
        const ye = ee => Pe ? (0, ae.d)(ee) : this.getEnabledCandidates(ee);
        let Ye = [];
        for (const Re of (0, ae.f)(ee))
          if (Ye = ye(Re), Ye.length > 0) break;
        if (0 === Ye.length) {
          if (Ne && performance.now() - Me < 1e4 && (0, ae.k)(ee)) return null;
          Ye = ye(ee)
        }
        const te = Ye.map(fM),
          le = Ae(null),
          se = Ye.filter(((ee, Pe) => ne(te[Pe], le))),
          Qe = se.length > 0 ? se : Ye,
          xe = pM(Qe.map(JM));
        return xe >= 0 ? Qe[xe] : null
      }
      validateFocus(ee, Pe) {
        if (this.pendingFocus) {
          var Ne, Me;
          const qe = this.pendingFocus.find();
          if (qe && (0, ae.q)(qe, ee.root)) return this.pendingFocus = null, void this.setFocus(qe, {
            byUser: !0
          });
          Pe > this.pendingFocus.untilMs && (null === (Ne = (Me = this.pendingFocus).holdWhile) || void 0 === Ne || !Ne.call(Me)) && (this.pendingFocus = null)
        }
        const qe = this.focused,
          ye = !!qe && (0, ae.q)(qe, ee.root);
        if (!(!ye && qe && qe === this.lastActivated && Pe - this.lastActivatedAtMs < 5e3 && ee.root.contains(qe) && (0, ae.m)(qe) && (0, ae.t)(qe))) {
          if (!ye && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Pe, void this.restoreLayerFocus(ee.root, !0);
          if ((!ye || !this.movedInLayer && !this.scrolledInLayer) && !(Pe - this.lastRefocusCheckMs < (ye ? 200 : 50)))
            if (this.lastRefocusCheckMs = Pe, ye) {
              const Ne = Pe - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ee.root) : null,
                Me = null !== Ne && void 0 !== Ne ? Ne : this.restoredFromMemory ? null : this.pickDefault(ee.root);
              Me && Me !== qe && this.setFocus(Me)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Pe = this.pendingFocus;
                return this.focusNearest(ee.root, this.lastFocusedCentre), void(this.pendingFocus = Pe)
              }
              this.setFocus(this.pickPreferred(ee.root))
            }
        }
      }
      handleButtons(ee, Pe) {
        if (ee.wasPressed((0, Qe.i)("menuToggleCursor"))) return XM(this.getHandoff()), !0;
        if (ee.wasPressed((0, Qe.i)("menuBack"))) {
          const ee = (0, Be.j)(Pe.root);
          return ee ? this.setFocus(ee, {
            byUser: !0
          }) : iN(this, Pe.root) || ((0, Be.g)(Pe.root) ? this.returnToOpener(Pe.root) : this.backToStrip(Pe.root) || (0, lM.b)()), !0
        }
        const Ne = (0, Qe.i)("menuConfirm");
        var Me, qe, ye;
        ee.wasPressed(Ne) && (this.confirmPressedOn = null !== (Me = this.focused) && void 0 !== Me && Me.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (qe = null === (ye = this.focused) || void 0 === ye ? void 0 : ye.getAttribute("data-pad-repeat")) && void 0 !== qe ? qe : null, this.confirmRepeated = ee.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ee.wasReleased(Ne)) {
          const ee = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ee && !this.confirmRepeated && ee === this.focused && ee.isConnected && !(0, ae.t)(ee)) {
            const Ne = ee.matches("[data-pad-tab]") ? ee.closest(GM) : null;
            Ne ? this.enterTab(ee, Ne, Pe.root, performance.now()) : this.activate(ee)
          }
          return !0
        }
        return this.repeatConfirm(ee, Ne), yM(this, ee, Pe)
      }
      repeatConfirm(ee, Pe) {
        const Ne = this.confirmPressedOn;
        Ne && null !== this.confirmRepeatKey && ee.isHeld(Pe) && (Ne === this.focused && Ne.isConnected && !(0, ae.t)(Ne) && Ne.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Ne.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Ne)) : this.confirmRepeatKey = null)
      }
      backToStrip(ee) {
        const Pe = this.focused;
        if (!(0, Re.g)().menuBackToCategories) return !1;
        const Ne = null !== Pe && void 0 !== Pe && Pe.isConnected ? this.tabStripNav.backToStrip(Pe, this.getEnabledCandidates(ee), ee) : null;
        return Ne && this.setFocus(Ne, {
          byUser: !0
        }), null !== Ne
      }
      returnToOpener(ee) {
        const Pe = this.lastActivatedKey;
        Pe && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Ne;
          return null !== (Ne = this.getEnabledCandidates(ee).find((ee => (0, Be.z)(ee) === Pe))) && void 0 !== Ne ? Ne : null
        })))
      }
      activate(ee) {
        var Pe;
        if ((0, WM.b)(ee) || (0, Be.A)(ee)) return;
        this.lastActivatedKey = null !== (Pe = (0, Be.z)(ee)) && void 0 !== Pe ? Pe : this.lastActivatedKey, this.lastActivated = ee, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ee);
        const Ne = this.layerRoot;
        if (Ne) {
          const Pe = new Set(Ne.querySelectorAll(TM)),
            Me = new Set(Ne.querySelectorAll(`[data-pad-initial-area], ${rM}`)),
            qe = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var qe;
            return (0, ae.q)(ee, Ne) ? null : null !== (qe = this.pickDefault(Ne, {
              exclude: Pe
            })) && void 0 !== qe ? qe : this.pickNewAreaStart(Ne, Me)
          }), 5e3, (() => ee.isConnected && (0, ae.t)(ee) && performance.now() - qe < 6e4))
        }(0, Be.e)(ee), (0, Be.i)(ee)
      }
      handleDirections(ee, Pe, Ne, Me) {
        const qe = UN(Pe.layer.kind) ? (0, Qe.i)("chat") : null;
        for (const te of me.y) {
          this.dpadRepeats.get(te).update(ee.isHeld(te), Ne) && (te !== qe || ee.wasPressed(te)) && this.move(Pe.root, te, Ne, !0)
        }
        const ye = Me ? (0, me.h)(ee.leftStick, (0, Re.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Ye = this.stickRepeat.update((0, me.db)(ye), Ne);
        if (Ye && this.move(Pe.root, Ye, Ne, !0), this.retryMove && Ne >= this.retryMove.atMs) {
          const {
            direction: ee
          } = this.retryMove;
          this.retryMove = null, this.move(Pe.root, ee, Ne, !1)
        }
      }
      move(ee, Pe, Ne, Me) {
        var qe;
        let ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (qe = this.tabOpenWait) || void 0 === qe ? void 0 : qe.wait) && Pe === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Ye = this.focused;
        if (!Ye || !Ye.isConnected) {
          const Pe = this.pickInitial(ee);
          return void(Pe && this.setFocus(Pe, {
            byUser: !0
          }))
        }
        const te = "Left" === Pe || "Right" === Pe,
          le = te ? (0, WM.b)(Ye) : null;
        if (le) return void le.adjust("Left" === Pe ? -1 : 1);
        const se = ee => null !== ee.closest("[data-pad-friends-column]"),
          Qe = se(Ye),
          xe = fM(Ye),
          Re = te || Ye.closest(GM) ? null : (ee => {
            const Pe = new Map;
            return Ne => {
              const Me = Ne.closest(GM);
              if (!Me) return !1;
              let qe = Pe.get(Me);
              if (void 0 === qe) {
                const Ne = fM(Me);
                qe = ZN(ee, Ne) && (Ne.right <= ee.left || Ne.left >= ee.right), Pe.set(Me, qe)
              }
              return qe
            }
          })(xe),
          Le = null !== Ye.closest(gM),
          me = this.getEnabledCandidates(ee).filter((ee => ee !== Ye && (te || se(ee) === Qe) && !(null !== Re && void 0 !== Re && Re(ee)) && (Le || !ee.closest(gM)))),
          he = me.map(fM),
          ue = We(Ye, "y", ee),
          He = Ae(ue);
        if (!ye && !ne(xe, He)) {
          const ee = me.filter(((ee, Pe) => ne(he[Pe], He)));
          if (ee.length > 0) {
            const Pe = {
              x: He.left + He.width / 2,
              y: He.top + He.height / 2
            };
            return void this.setFocus(ee[DN(Pe, ee.map(fM))], {
              byUser: !0
            })
          }
        }
        const Xe = te ? ((ee, Pe, Ne) => {
            const Me = fM(ee),
              qe = ee.closest(GM),
              ye = qe ? fM(qe) : null;
            return Pe.map(((Pe, Ye) => {
              const te = Ne[Ye];
              if (te.bottom > Me.top && te.top < Me.bottom) return !0;
              const le = Pe.closest(GM);
              if (qe && ye) return le !== qe && (null !== le || te.bottom <= ye.top || te.top >= ye.bottom);
              if (le) return !ZN(Me, fM(le));
              let se = ee;
              for (let Ne = ee.parentElement; Ne && !Ne.contains(Pe); Ne = Ne.parentElement) se = Ne;
              const Qe = fM(se);
              return te.right > Qe.left && te.left < Qe.right
            }))
          })(Ye, me, he) : void 0,
          de = te && !Ye.closest(GM) ? (ee => ee.map((ee => !ee.closest(DM))))(me) : void 0,
          Ve = ((ee, Pe) => {
            const Ne = [];
            for (let qe = ee; qe; qe = qe.parentElement) Ne.push(qe);
            const Me = new Map;
            return Ne.forEach(((ee, Pe) => {
              Me.set(ee, Ne.length - 1 - Pe)
            })), Pe.map((ee => {
              for (let Pe = ee; Pe; Pe = Pe.parentElement) {
                const ee = Me.get(Pe);
                if (void 0 !== ee) return ee
              }
              return -1
            }))
          })(Ye, me),
          Fe = te ? "x" : "y",
          Se = We(Ye, Fe, ee);
        let Ze = jN(xe, he, Pe, Ve, Xe, de);
        if (Ze >= 0 && Se && !Se.contains(me[Ze])) {
          const ee = me.flatMap(((ee, Pe) => Se.contains(ee) ? [Pe] : [])),
            Ne = Pe => Pe && ee.map((ee => Pe[ee])),
            Me = jN(xe, ee.map((ee => he[ee])), Pe, ee.map((ee => Ve[ee])), Ne(Xe), Ne(de));
          Ze = Me >= 0 ? ee[Me] : Ze
        }
        if (Ze >= 0) return void this.moveTo(Ye, me[Ze], me, ee, Pe, ye);
        if (!Me) return;
        const je = "Right" === Pe || "Down" === Pe ? 1 : -1;
        if (Se && ve(Se, Fe, je)) {
          const ee = "y" === Fe ? Se.clientHeight : Se.clientWidth;
          pe(Se, Fe, je * ee * .5), this.retryMove = {
            direction: Pe,
            atMs: Ne + 80
          }
        }
      }
      moveTo(ee, Pe, Ne, Me, qe, ye) {
        const Ye = this.tabStripNav.findTabContent(ee, Pe, Me);
        Ye && "true" !== ee.dataset.padSelected ? this.openTab(ee, Ye, Me, qe) : ye && !Ye || this.setFocus(this.tabStripNav.redirect(ee, Pe, Ne, Me), {
          byUser: !0
        })
      }
      openTab(ee, Pe, Ne, Me) {
        (0, Be.e)(ee), this.focusWhenFound((() => "true" !== ee.dataset.padSelected ? null : this.tabStripNav.pickContentStart(Pe, this.getEnabledCandidates(Ne), Ne)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Me
        }
      }
      enterTab(ee, Pe, Ne, Me) {
        this.move(Ne, (ee => {
          const Pe = [...ee.querySelectorAll(nM)].filter((Pe => Pe.closest(AM) === ee));
          if (Pe.length >= 2) {
            const ee = Pe[0].getBoundingClientRect(),
              Ne = Pe[1].getBoundingClientRect();
            return Math.abs(Ne.top - ee.top) > Math.abs(Ne.left - ee.left) ? "Right" : "Down"
          }
          const Ne = ee.getBoundingClientRect();
          return Ne.height > Ne.width ? "Right" : "Down"
        })(Pe), Me, !1, !0), this.focused !== ee || this.pendingFocus || this.activate(ee)
      }
      handleScroll(ee, Pe) {
        const Ne = (0, me.h)(ee.rightStick, .2);
        if (0 === Ne.x && 0 === Ne.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Me = ee.dtMs / 1e3;
        for (const ye of ["x", "y"]) {
          var qe;
          const ee = Ne[ye];
          if (0 === ee) continue;
          const Ye = null !== (qe = We(this.focused, ye, Pe.root)) && void 0 !== qe ? qe : De(Pe.root, ye);
          if (!Ye) continue;
          const te = Math.sign(ee) * ee * ee * 1500 * Me + this.scrollRemainder[ye],
            le = Math.trunc(te);
          this.scrollRemainder[ye] = te - le, 0 !== le && (pe(Ye, ye, le), this.scrolledInLayer = !0)
        }
      }
    };
    var cM = Ne(12190);
    var aM = Ne(12713),
      bM = Ne(12717);
    const eq = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Pq = {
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
          ...eq,
          minIntervalMs: 1e3
        },
        preview: {
          ...eq,
          minIntervalMs: 0
        }
      };
    const Nq = new class {
        constructor(ee) {
          this.deps = ee, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ee => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ee))
          }
        }
        play(ee, Pe) {
          const Ne = Pq[ee];
          if (!this.deps.isVibrationOn() || Ne.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Me = this.lastPlayedMs[ee];
          if (void 0 !== Me && Pe - Me < Ne.minIntervalMs) return !1;
          const qe = this.deps.getActuator();
          if (!qe) return !1;
          this.lastPlayedMs[ee] = Pe;
          const {
            duration: ye,
            strongMagnitude: Ye,
            weakMagnitude: te
          } = Ne;
          try {
            qe.playEffect("dual-rumble", {
              duration: ye,
              strongMagnitude: Ye,
              weakMagnitude: te
            }).catch(this.logFailure)
          } catch (le) {
            this.logFailure(le)
          }
          return !0
        }
      }({
        getActuator: () => (ee => {
          const Pe = null === ee || void 0 === ee ? void 0 : ee.vibrationActuator;
          return "function" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.playEffect) ? Pe : null
        })(Ye.i.getActiveGamepad()),
        isVibrationOn: () => (0, Re.g)().vibration,
        isPadInUse: Le.j
      }),
      Mq = ee => {
        Nq.play(ee, performance.now())
      };
    var qq = Ne(12192),
      yq = Ne(5928),
      Yq = Ne(804),
      tq = Ne(37),
      lq = Ne(1235);
    class sq {
      constructor(ee) {
        this.deps = ee
      }
      check() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Pe = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Pe) return "skipped";
        const Ne = ee ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Ne || this.deps.readReportedVisitId() === Ne ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Ne), this.deps.Tx(Pe, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Qq = "controllerUsageReportedVisit";
    var xq = Ne(1834),
      Rq = Ne(2398),
      Lq = Ne(1966),
      mq = Ne(1590);
    const hq = ee => ({
        translationKey: `controller:${ee}`
      }),
      uq = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: hq("padButtonView"),
        Menu: hq("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: hq("padButtonDpadUp"),
        Down: hq("padButtonDpadDown"),
        Left: hq("padButtonDpadLeft"),
        Right: hq("padButtonDpadRight"),
        Home: hq("padButtonHome"),
        LeftStick: hq("padButtonLeftStick"),
        RightStick: hq("padButtonRightStick")
      },
      Hq = {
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
          View: hq("padButtonCreate"),
          Menu: hq("padButtonOptions")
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
      Xq = (ee, Pe) => {
        var Ne;
        const Me = null !== (Ne = Hq[ee][Pe]) && void 0 !== Ne ? Ne : uq[Pe];
        return "string" === typeof Me ? Me : (0, qe.z)(mq.h.get().getCurrentLanguageCode(), Me.translationKey)
      },
      dq = ee => {
        let {
          glyph: Pe,
          family: Ne,
          className: Me
        } = ee;
        const qe = (0, Le.D)(),
          ye = null !== Ne && void 0 !== Ne ? Ne : qe,
          Ye = (0, qq.g)(ye, Pe);
        return (0, Te.jsx)("span", {
          className: Ee()("ControllerGlyph", Me),
          role: "img",
          "aria-label": Xq(ye, Pe),
          style: {
            "--pad-glyph-mask": `url(${Ye})`,
            "--pad-glyph-aspect": (0, qq.d)(ye, Pe)
          }
        })
      };
    var Vq = Ne(2610);
    const Fq = ee => {
      let {
        action: Pe
      } = ee;
      const {
        t: Ne
      } = (0, qe.D)();
      switch (Pe.kind) {
        case "reload":
          return (0, Te.jsx)("span", {
            children: Ne("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Te.jsx)(Vq.b, {
            text: Pe.description ? [{
              icon: Pe.icon
            }, ` ${Pe.description}`] : [{
              icon: Pe.icon
            }]
          });
        case "touchButton":
          return (0, Te.jsx)(Vq.b, {
            text: Pe.label
          })
      }
    };
    var Sq = Ne(12725);
    const Zq = ee => {
      let {
        hold: Pe
      } = ee;
      return (0, Te.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Pe.holdMs}ms`
        },
        children: (0, Te.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Pe.id)
    };
    var jq = Ne(12747),
      Kq = Ne(12749),
      zq = Ne(12758),
      Wq = Ne(12743);
    const kq = () => {
        const {
          gameState: ee
        } = (0, le.m)(["gameState"]), Pe = (0, Le.z)(), [Me, qe] = (0, Ue.useState)(!1), [ye, Ye] = (0, Ue.useState)(!1);
        return (0, Ue.useEffect)((() => {
          "inGame" === ee && qe(!0)
        }), [ee]), (0, Ue.useEffect)((() => {
          if (!Me) return;
          let ee = null,
            Pe = !1;
          return Promise.all([Ne.e(104), Ne.e(125), Ne.e(351), Ne.e(352), Ne.e(115), Ne.e(323), Ne.e(170)]).then((() => Ne(43661))).then((ee => ee.startWasmPadGameplay)).then((Ne => {
            Pe || (ee = Ne())
          })).catch((ee => {
            console.error("Pad gameplay failed to load", ee), Pe || Ye(!0)
          })), () => {
            var Ne;
            Pe = !0, null === (Ne = ee) || void 0 === Ne || Ne()
          }
        }), [Me]), (0, Ue.useEffect)((() => {
          ye && Pe && (Ye(!1), xq.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ee => {
            !0 === ee && (0, Rq.reloadBloxd)()
          })))
        }), [ye, Pe]), (0, Te.jsxs)(Te.Fragment, {
          children: [(0, Te.jsx)(Dq, {}), (0, Te.jsx)(Jq, {}), (0, Te.jsx)(vq, {})]
        })
      },
      Dq = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Le.z)(), {
          gameState: Ne,
          isUiHidden: Me
        } = (0, le.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: ye
        } = (0, Re.n)(), Ye = (0, Sq.m)(), te = (0, Sq.q)(), [se, xe] = (0, Ue.useState)(zq.e);
        return (0, Lq.i)(Wq.u, xe), !Pe || ye || Me || "inGame" !== Ne || !Ye && !se ? null : (0, Te.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Ye && (0, Te.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Te.jsx)(dq, {
              glyph: (0, Qe.i)("actionButton")
            }), (0, Te.jsx)(Fq, {
              action: Ye
            }), te && (0, Te.jsx)("span", {
              className: "PadActionHintMore",
              children: ee("controller:gameplayActionWheelHint")
            })]
          }), se && (0, Te.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Te.jsx)(dq, {
              glyph: (0, Qe.i)("pickBlock")
            }), (0, Te.jsx)("span", {
              children: ee("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Jq = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Le.z)(), {
          gameState: Ne,
          isUiHidden: Me
        } = (0, le.m)(["gameState", "isUiHidden"]), [ye, Ye] = (0, Ue.useState)(jq.b);
        return (0, Lq.i)(Wq.r, Ye), Pe && !Me && "inGame" === Ne && ye ? (0, Te.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Te.jsx)("span", {
            children: ee("controller:gameplayDropStack")
          }), (0, Te.jsx)(Zq, {
            hold: ye
          })]
        }) : null
      },
      vq = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Le.z)(), {
          gameState: Ne,
          isUiHidden: Me
        } = (0, le.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: ye
        } = (0, Re.n)(), [Ye, te] = (0, Ue.useState)(Kq.e);
        return (0, Lq.i)(Wq.n, te), Pe && !Me && "inGame" === Ne && Ye ? (0, Te.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!ye && (0, Te.jsx)(dq, {
            glyph: (0, Qe.i)("attack")
          }), (0, Te.jsx)("span", {
            children: ee("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var pq = Ne(12760),
      Aq = Ne(4262),
      nq = Ne(12171);
    const Uq = ee => ee && !(0, pq.e)(xN.b.get("shopInfo")),
      wq = () => {
        const ee = "inGame" === (0, le.m)(["gameState"]).gameState;
        return (0, Aq.h)("shopInfo", (() => {
          (0, nq.i)(Uq(ee))
        })), (0, Ue.useEffect)((() => {
          (0, nq.i)(Uq(ee))
        }), [ee]), null
      },
      Eq = () => {
        const {
          t: ee
        } = (0, qe.D)(), {
          hideButtonHints: Pe
        } = (0, Re.n)();
        (0, Le.D)();
        const Ne = (0, EP.i)();
        return (0, Ue.useEffect)((() => (() => {
          const ee = xe.e.register({
              name: "inventory",
              isActive: qN.isActive,
              onFrame: qN.onFrame,
              onDeactivate: qN.onDeactivate,
              wakePressActs: qN.wakePressActs
            }),
            Pe = ee => {
              qN.noteRealPointer(ee), qN.shouldBlockRealPointer(ee) && ee.stopPropagation()
            };
          for (const Ye of yN) window.addEventListener(Ye, Pe, !0);
          const Ne = (0, ce.m)((() => {
              "inventory" !== xe.e.getActiveConsumerName() && qN.forgetSurface()
            })),
            Me = ee => {
              const Pe = ee.target;
              (0, Le.j)() && (0, Ie.i)(Pe) && Pe.closest(FP) && (0, ce.j)() && (0, ce.p)(Pe)
            };
          document.addEventListener("focusout", Me, !0);
          const {
            invalidate: qe,
            onScroll: ye
          } = qN.targets;
          return document.addEventListener("scroll", ye, !0), window.addEventListener("resize", qe), () => {
            ee(), Ne();
            for (const ee of yN) window.removeEventListener(ee, Pe, !0);
            document.removeEventListener("scroll", ye, !0), document.removeEventListener("focusout", Me, !0), window.removeEventListener("resize", qe), qN.targets.disconnect()
          }
        })()), []), (0, Te.jsxs)(Te.Fragment, {
          children: [(0, Te.jsx)(re, {
            placer: qN.ring,
            className: "InventorySlotCursorRing"
          }), Ne.showing && !Pe && (0, Te.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Oe(Ne).map((Pe => {
              let {
                actions: Me,
                labelKey: qe
              } = Pe;
              return (0, Te.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Me.map((ee => (0, Te.jsx)(dq, {
                  glyph: (0, Qe.i)(ee)
                }, ee))), (0, Te.jsx)("span", {
                  children: ee(`controller:${qe}`)
                }), "inventoryDrop" === qe && Ne.dropStackHold && (0, Te.jsx)(Zq, {
                  hold: Ne.dropStackHold
                })]
              }, qe)
            }))
          })]
        })
      },
      Tq = [{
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
      oq = ee => Array.from(ee).map((ee => ({
        type: "char",
        char: ee,
        width: 1
      }))),
      gq = function(ee) {
        return {
          type: "command",
          command: ee,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Gq = [gq("page", 2), gq("otherPage"), gq("caretLeft"), gq("space", 3), gq("caretRight"), gq("close", 1.5), gq("submit", 1.5)],
      rq = [gq("page", 2), gq("otherPage"), gq("caretLeft"), gq("space", 2), gq("caretRight"), gq("newline"), gq("close", 1.5), gq("submit", 1.5)],
      Bq = [
        [...oq("1234567890"), gq("backspace")], oq("qwertyuiop/"), oq("asdfghjkl'?"), [gq("shift", 2), ...oq("zxcvbnm,.")]
      ],
      Cq = [
        [...oq("1234567890"), gq("backspace")], oq("!@#$%^&*()/"), oq('-_=+[]{};:"'), oq("~`|\\<>'\u20ac\xa3,.")
      ],
      fq = {
        letters: Bq,
        accents: [
          [...oq("1234567890"), gq("backspace")], oq("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), oq("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [gq("shift", 2), ...oq("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Cq
      },
      Iq = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      iq = (ee, Pe) => "letters" === ee ? Pe ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ee ? "symbols" : "accents"
      },
      Oq = function(ee, Pe) {
        const Ne = ((ee, Pe) => [...fq[ee], Pe ? rq : Gq])(ee, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Pe) return Ne;
        const Me = Math.min(2, cq(Ne[0]) / Pe);
        return [Array.from({
          length: Pe
        }, ((ee, Pe) => ({
          type: "phrase",
          phraseIndex: Pe,
          width: Me
        }))), ...Ne]
      },
      cq = ee => ee.reduce(((ee, Pe) => ee + Pe.width), 0),
      aq = ee => Math.max(...ee.map(cq)),
      bq = (ee, Pe) => {
        const Ne = ee[Pe.row];
        let Me = (aq(ee) - cq(Ne)) / 2;
        for (let qe = 0; qe < Pe.col; qe++) Me += Ne[qe].width;
        return Me + Ne[Pe.col].width / 2
      },
      ey = (ee, Pe, Ne) => {
        let Me = 0,
          qe = 1 / 0;
        for (let ye = 0; ye < ee[Pe].length; ye++) {
          const Ye = Math.abs(bq(ee, {
            row: Pe,
            col: ye
          }) - Ne);
          Ye < qe - 1e-9 && (Me = ye, qe = Ye)
        }
        return Me
      },
      Py = (ee, Pe) => {
        const Ne = Math.max(0, Math.min(ee.length - 1, Pe.row));
        return {
          row: Ne,
          col: Math.max(0, Math.min(ee[Ne].length - 1, Pe.col))
        }
      },
      Ny = (ee, Pe, Ne) => "once" === ee && Pe - Ne <= 400 ? "caps" : "off" === ee ? "once" : "off",
      My = (ee, Pe) => "once" === ee && (ee => ee.toLowerCase() !== ee.toUpperCase())(Pe) ? "off" : ee,
      qy = (ee, Pe, Ne) => {
        if ("symbols" === Pe || "off" === Ne) return ee;
        const Me = ee.toUpperCase();
        return 1 === Me.length ? Me : ee
      };
    var yy = Ne(12615),
      Yy = Ne(12772);
    const ty = {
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
      ly = ["Vx", "nameTag"],
      sy = ee => {
        const Pe = ee.target instanceof HTMLTextAreaElement && !ly.includes(ee.kind);
        return Oq(ee.page, "chat" === ee.kind ? Yy.g.length : 0, Pe)
      },
      Qy = ee => {
        const Pe = ee.getBoundingClientRect(),
          Ne = window.innerHeight,
          Me = Pe.top + Pe.height / 2 < Ne / 2 ? "bottom" : "top",
          qe = "bottom" === Me ? Ne - Pe.bottom - 6 : Pe.top - 6;
        return {
          placement: Me,
          maxHeightPx: Math.min(.46 * Ne, Math.max(.3 * Ne, qe))
        }
      },
      xy = ee => {
        (0, pN.f)(ee) ? (0, pN.d)().close(): (OM.noteChosenStop(ee), ee.blur())
      };
    class Ry {
      constructor(ee) {
        this.host = ee, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ee, Pe) {
        this.phraseTexts = ee, this.phrasesFill = Pe
      }
      pressKey(ee) {
        const Pe = this.host.getState(),
          Ne = sy(Pe),
          Me = Ne[ee.row][ee.col];
        this.host.setState({
          ...Pe,
          focus: ee,
          preferredX: bq(Ne, ee)
        }), "char" === Me.type ? this.typeChar(Me.char) : "command" === Me.type ? this.runCommand(Me.command) : this.sendPhrase(Me.phraseIndex)
      }
      runCommand(ee) {
        const Pe = this.host.getState();
        switch (ee) {
          case "backspace":
            (0, Ie.c)(Pe.target);
            break;
          case "space":
            (0, Ie.e)(Pe.target, " ");
            break;
          case "newline":
            (0, Ie.e)(Pe.target, "\n");
            break;
          case "caretLeft":
            (0, Ie.j)(Pe.target, -1);
            break;
          case "caretRight":
            (0, Ie.j)(Pe.target, 1);
            break;
          case "shift": {
            const ee = performance.now();
            this.host.setState({
              ...Pe,
              shift: Ny(Pe.shift, ee, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ee;
            break
          }
          case "page":
          case "otherPage": {
            const Ne = iq(Pe.page, Pe.accentsFirst)[ee];
            this.host.setState({
              ...Pe,
              page: Ne,
              focus: Py(sy({
                ...Pe,
                page: Ne
              }), Pe.focus)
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
            (0, pN.f)(Pe.target) && (0, pN.d)().selectNextChannel()
        }
      }
      submit() {
        var ee, Pe;
        const {
          target: Ne
        } = this.host.getState();
        this.host.hide(), (0, pN.f)(Ne) ? (0, pN.d)().submit() : (OM.noteChosenStop(Ne), null === (ee = (Pe = (0, pN.e)(Ne)).submit) || void 0 === ee || ee.call(Pe), document.activeElement === Ne && Ne.blur())
      }
      close() {
        const {
          target: ee
        } = this.host.getState();
        this.host.hide(), xy(ee)
      }
      typeChar(ee) {
        const {
          target: Pe,
          page: Ne,
          shift: Me
        } = this.host.getState();
        (0, Ie.e)(Pe, qy(ee, Ne, Me)), this.host.setState({
          ...this.host.getState(),
          shift: My(Me, ee)
        })
      }
      sendPhrase(ee) {
        if (this.phrasesFill) {
          const {
            target: Pe
          } = this.host.getState(), Ne = this.phraseTexts[ee];
          Ne && (Pe.setSelectionRange(0, Pe.value.length), (0, Ie.e)(Pe, Ne))
        } else Yy.i.claim(performance.now()) && (this.host.hide(), (0, pN.d)().sendLine(this.phraseTexts[ee]))
      }
    }
    var Ly = Ne(12638);
    const my = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      hy = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class uy {
      constructor(ee, Pe) {
        this.host = ee, this.editor = Pe, this.lastDirection = null, this.navRepeat = new me.c((0, he.e)(my)), this.commandRepeats = new Map(Tq.filter((ee => {
          let {
            repeats: Pe
          } = ee;
          return Pe
        })).map((ee => {
          let {
            command: Pe
          } = ee;
          return [Pe, (0, he.e)(hy)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ee of this.commandRepeats.values()) ee.reset()
      }
      onVisibleFrame(ee) {
        const Pe = performance.now();
        for (const {
            command: qe,
            action: ye
          }
          of Tq) {
          const Ne = (0, Qe.i)(ye),
            Me = this.commandRepeats.get(qe);
          if ((Me ? Me.update(ee.isHeld(Ne), Pe) : ee.wasPressed(Ne)) && (this.editor.runCommand(qe), !this.host.getState().visible)) return
        }
        if (ee.wasPressed((0, Qe.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Ne = this.readNavDirection(ee);
        this.lastDirection = Ne;
        const Me = this.navRepeat.update(Ne, Pe);
        Me && this.navigate(Me)
      }
      onHiddenFrame(ee, Pe) {
        var Ne;
        if (ee.wasPressed((0, Qe.i)("keyboardClose"))) return void xy(Pe);
        const Me = (0, Qe.i)("keyboardType");
        if (ee.wasPressed(Me)) return xe.e.consumeButton(Me), void this.host.open(Pe);
        const qe = this.readNavDirection(ee),
          ye = null !== qe && qe !== this.lastDirection;
        if (this.lastDirection = qe, !ye || (0, pN.f)(Pe)) return;
        const Ye = (null === (Ne = (0, lM.c)()) || void 0 === Ne ? void 0 : Ne.root.contains(Pe)) || null !== Pe.closest(".EntireInventoryWrapper");
        xy(Pe), Ye && xe.e.handOffHeldInput()
      }
      navigate(ee) {
        const Pe = this.host.getState();
        if ("Up" === ee && 0 === Pe.focus.row && "chat" === Pe.kind) return (0, pN.d)().stepHistory(), void this.host.setState({
          ...Pe
        });
        const Ne = ((ee, Pe, Ne, Me) => {
          if ("Left" === Ne || "Right" === Ne) {
            const Me = ee[Pe.row].length,
              qe = (Pe.col + ("Right" === Ne ? 1 : -1) + Me) % Me,
              ye = {
                row: Pe.row,
                col: qe
              };
            return {
              pos: ye,
              preferredX: bq(ee, ye)
            }
          }
          const qe = (Pe.row + ("Down" === Ne ? 1 : -1) + ee.length) % ee.length;
          return {
            pos: {
              row: qe,
              col: ey(ee, qe, Me)
            },
            preferredX: Me
          }
        })(sy(Pe), Pe.focus, ee, Pe.preferredX);
        this.host.setState({
          ...Pe,
          focus: Ne.pos,
          preferredX: Ne.preferredX
        })
      }
      readNavDirection(ee) {
        for (const Pe of me.y)
          if (ee.isHeld(Pe)) return Pe;
        return (0, me.db)((0, me.h)(ee.leftStick, (0, Re.g)().moveDeadzone))
      }
    }
    const Hy = ["Up", "Down", "Left", "Right"],
      Xy = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const dy = new class {
      constructor() {
        this.state = ty, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Ry(this), this.padInput = new uy(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ee) {
        const Pe = ee.visible !== this.state.visible;
        this.state = ee;
        for (const Ne of this.listeners) Ne();
        Pe && se.l.Dx(Ly.b, ee.visible)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      install() {
        const ee = xe.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Ie.i)(document.activeElement),
            onFrame: ee => {
              this.onFrame(ee)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ee => Hy.includes(ee) || !this.state.visible && ee === (0, Qe.i)("keyboardType")
          }),
          Pe = ee => {
            const Pe = ee.target;
            (0, Ie.i)(Pe) && (Pe === this.pendingChatInput || (0, Le.j)() ? this.open(Pe) : this.state.visible && Pe !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Ne = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Me = ee => {
            ee.isTrusted && this.state.visible && (ee => !ee.repeat && !Xy.has(ee.key) && !(0, yy.c)(ee.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ee.key))(ee) && this.hide()
          },
          qe = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Qy(this.state.target)
            })
          };
        document.addEventListener("focusin", Pe, !0), document.addEventListener("focusout", Ne, !0), window.addEventListener("keydown", Me, !0), window.addEventListener("resize", qe);
        const ye = se.l.subscribe(Wq.c, (() => {
            this.openChat()
          })),
          Ye = se.l.subscribe(Ly.d, (ee => {
            this.openForField(ee)
          }));
        return () => {
          ee(), document.removeEventListener("focusin", Pe, !0), document.removeEventListener("focusout", Ne, !0), window.removeEventListener("keydown", Me, !0), window.removeEventListener("resize", qe), se.l.unsubscribe(ye), se.l.unsubscribe(Ye), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ee = (0, pN.d)();
        ee ? document.activeElement !== ee.input ? (this.clearPendingChat(), this.pendingChatInput = ee.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ee.open()) : this.open(ee.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ee) {
        (0, Ie.i)(ee) ? (document.activeElement !== ee && ee.focus(), document.activeElement === ee && this.open(ee)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ee)
      }
      open(ee) {
        var Pe;
        if (this.clearPendingChat(), this.ownedField = ee, this.state.visible && this.state.target === ee) return;
        this.restoreInputMode(), (0, Ie.l)(ee), this.savedInputMode = ee.getAttribute("inputmode"), ee.setAttribute("inputmode", "none");
        const Ne = {
          ...ty,
          visible: !0,
          target: ee,
          kind: (0, pN.f)(ee) ? "chat" : null !== (Pe = (0, pN.e)(ee).kind) && void 0 !== Pe ? Pe : null,
          accentsFirst: (Me = mq.h.get().getCurrentLanguageCode(), Iq.has(Me)),
          ...Qy(ee)
        };
        var Me;
        const qe = sy(Ne),
          ye = ((ee, Pe) => {
            for (let Ne = 0; Ne < ee.length; Ne++) {
              const Me = ee[Ne].findIndex((ee => "char" === ee.type && ee.char === Pe));
              if (-1 !== Me) return {
                row: Ne,
                col: Me
              }
            }
            return null
          })(qe, "q");
        this.padInput.reset(), this.setState({
          ...Ne,
          focus: ye,
          preferredX: bq(qe, ye)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(ty))
      }
      onFrame(ee) {
        if (this.releaseLostField()) return;
        const Pe = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ee) : (0, Ie.i)(Pe) && this.padInput.onHiddenFrame(ee, Pe)
      }
      releaseLostField() {
        const ee = this.ownedField;
        return !(null === ee || ee.isConnected && document.activeElement === ee) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ee
        } = this.state;
        ee && (null === this.savedInputMode ? ee.removeAttribute("inputmode") : ee.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Vy = Ne(12779),
      Fy = Ne(5609),
      Sy = Ne(1623);
    const Zy = new Map(Tq.map((ee => {
        let {
          command: Pe,
          action: Ne
        } = ee;
        return [Pe, Ne]
      }))),
      jy = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Ky = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Vx: "controller:keyboardTargetBookTitle"
      },
      zy = ee => {
        const Pe = (() => {
          const [, ee] = (0, Ue.useReducer)((ee => ee + 1), 0);
          return ee
        })();
        (0, Ue.useEffect)((() => {
          if (!ee) return;
          const Ne = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const qe of Ne) ee.addEventListener(qe, Pe);
          document.addEventListener("selectionchange", Pe);
          const Me = new MutationObserver(Pe);
          return Me.observe(ee, {
            attributeFilter: ["placeholder"]
          }), () => {
            Me.disconnect();
            for (const Me of Ne) ee.removeEventListener(Me, Pe);
            document.removeEventListener("selectionchange", Pe)
          }
        }), [ee, Pe])
      },
      Wy = ee => {
        ee.preventDefault()
      },
      ky = ee => {
        "mouse" !== ee.pointerType && ee.preventDefault()
      },
      Dy = () => {
        var ee;
        const {
          t: Pe
        } = (0, qe.D)(), Ne = (() => {
          const [ee, Pe] = (0, Ue.useState)(dy.getState());
          return (0, Ue.useEffect)((() => dy.subscribe((() => {
            Pe(dy.getState())
          }))), []), ee
        })(), Me = (0, Le.z)(), ye = (0, Ue.useRef)(null);
        (0, Re.n)(), (0, Le.D)(), (0, Ue.useEffect)((() => {
          const ee = dy.install(),
            Pe = null;
          return () => {
            ee(), null === Pe || void 0 === Pe || Pe()
          }
        }), []);
        const Ye = (0, Vy.n)(),
          te = Ne.visible && "chat" === Ne.kind ? Ne.target : null;
        zy(te);
        const le = null !== (ee = null === te || void 0 === te ? void 0 : te.value) && void 0 !== ee ? ee : "",
          se = (0, Yy.d)(le, le.startsWith("/") ? (0, Fy.g)() : [], Yy.g.length),
          xe = le.startsWith("/"),
          me = xe ? Yy.g.map(((ee, Pe) => {
            var Ne;
            return null !== (Ne = se[Pe]) && void 0 !== Ne ? Ne : ""
          })) : Ye;
        if ((0, Ue.useEffect)((() => {
            dy.editor.setPhraseRow(me, xe)
          })), (0, Ue.useEffect)((() => {
            const ee = ye.current;
            if (ee) return ee.addEventListener("touchstart", Wy, {
              passive: !1
            }), () => {
              ee.removeEventListener("touchstart", Wy)
            }
          }), [Ne.visible]), !Ne.visible) return null;
        const he = sy(Ne),
          ue = aq(he),
          He = ee => "char" === ee.type ? qy(ee.char, Ne.page, Ne.shift) : "phrase" === ee.type ? me[ee.phraseIndex] : (ee => {
            switch (ee) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Ne.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return jy[iq(Ne.page, Ne.accentsFirst)[ee]];
              case "space":
                return Pe("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Pe("chat" === Ne.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ee.command),
          Xe = ee => {
            dy.editor.pressKey(ee)
          };
        return (0, Te.jsxs)(Sy.e, {
          level: 3,
          ref: ye,
          className: Ee()(pN.k, "top" === Ne.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Ne.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": he.length,
            "--pad-keyboard-height": `${Ne.maxHeightPx}px`
          },
          onPointerDown: ky,
          onMouseDown: Wy,
          children: [(0, Te.jsx)(Jy, {
            target: Ne.target,
            label: Ne.kind ? Pe(Ky[Ne.kind]) : Ne.target.placeholder || Pe("controller:keyboardTargetText")
          }), (0, Te.jsx)("div", {
            className: "PadKeyboardRows",
            children: he.map(((ee, Pe) => (0, Te.jsx)("div", {
              className: Ee()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ee[0].type
              }),
              children: ee.map(((ee, qe) => {
                const ye = Me && Ne.focus.row === Pe && Ne.focus.col === qe,
                  Ye = "command" === ee.type ? Zy.get(ee.command) : void 0;
                return (0, Te.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ee.width / ue * 100 + "%"
                  },
                  children: (0, Te.jsxs)(Sy.e, {
                    level: 2,
                    className: Ee()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: ye,
                      PadKeyboardKeyCommand: "command" === ee.type,
                      PadKeyboardKeyPhrase: "phrase" === ee.type,
                      PadKeyboardKeyActive: "command" === ee.type && "shift" === ee.command && "off" !== Ne.shift,
                      PadKeyboardKeySubmit: "command" === ee.type && "submit" === ee.command
                    }),
                    role: "button",
                    onClick: () => {
                      Xe({
                        row: Pe,
                        col: qe
                      })
                    },
                    onTouchEnd: ee => {
                      var Ne, Me;
                      ee.preventDefault(), Ne = ee.changedTouches[0], Me = ee.currentTarget.getBoundingClientRect(), Ne && Ne.clientX >= Me.left && Ne.clientX <= Me.right && Ne.clientY >= Me.top && Ne.clientY <= Me.bottom && Xe({
                        row: Pe,
                        col: qe
                      })
                    },
                    children: [(0, Te.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: He(ee)
                    }), Me && Ye && (0, Te.jsx)(dq, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Qe.i)(Ye)
                    })]
                  })
                }, qe)
              }))
            }, Pe)))
          })]
        })
      },
      Jy = ee => {
        let {
          target: Pe,
          label: Ne
        } = ee;
        zy(Pe);
        const Me = (0, Ue.useRef)(null),
          qe = (0, Ue.useRef)(null),
          ye = Pe instanceof HTMLTextAreaElement;
        (0, Ue.useLayoutEffect)((() => {
          const ee = Me.current,
            Pe = qe.current;
          ye ? ee.scrollTop = Pe.offsetTop - ee.clientHeight / 2 : ee.scrollLeft = Pe.offsetLeft - ee.clientWidth / 2
        }));
        const {
          value: Ye,
          start: te,
          end: le
        } = (0, Ie.p)(Pe), se = "password" === Pe.type ? "\u2022".repeat(Ye.length) : Ye;
        return (0, Te.jsxs)(Sy.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, Te.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Ne
          }), (0, Te.jsxs)("div", {
            ref: Me,
            className: Ee()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: ye
            }),
            children: [(0, Te.jsx)("span", {
              children: se.slice(0, te)
            }), (0, Te.jsx)("span", {
              ref: qe,
              className: "PadKeyboardCaret"
            }), te !== le && (0, Te.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: se.slice(te, le)
            }), (0, Te.jsx)("span", {
              children: se.slice(le)
            }), 0 === se.length && Pe.placeholder && Pe.placeholder !== Ne && (0, Te.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Pe.placeholder
            })]
          })]
        })
      };
    var vy = Ne(1889),
      py = Ne(6436);
    const Ay = function() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return Pe.map(Qe.i)
      },
      ny = (ee, Pe) => {
        const Ne = ON(ee);
        return Ne ? [{
          glyphs: [Ne],
          labelKey: Pe
        }] : []
      },
      Uy = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      wy = "--pad-hint-bar-clearance",
      Ey = "[data-pad-hint-bar-avoid]",
      Ty = ee => {
        const Pe = [];
        for (const Ne of ee)(0, ae.m)(Ne) && Pe.push(Ne.getBoundingClientRect());
        return Pe
      },
      oy = ee => {
        if (!ee) return null;
        const Pe = (0, lM.c)(),
          Ne = Pe ? Ty(((ee, Pe) => {
            const Ne = ee.closest(Ey);
            return Ne ? [Ne] : ("popup" === Pe ? document : ee).querySelectorAll(Ey)
          })(Pe.root, Pe.layer.kind)) : [],
          Me = !Pe || Pe.root.hasAttribute("data-pad-shows-hud");
        if (((0, py.i)(null === Pe || void 0 === Pe ? void 0 : Pe.layer.kind, (0, py.j)()) || Me) && Ne.push(...Ty(document.querySelectorAll(Uy.join(",")))), 0 === Ne.length) return null;
        const {
          width: qe,
          height: ye
        } = ee.getBoundingClientRect(), Ye = window.innerHeight - 8, te = (0, py.n)(Ye, {
          width: qe,
          height: ye
        }, window.innerWidth / 2, Ne, 8);
        return te === Ye ? null : Math.round(window.innerHeight - te)
      },
      gy = ee => {
        const Pe = document.documentElement.style,
          Ne = ee ? `${Math.round(window.innerHeight-ee.getBoundingClientRect().top)}px` : "";
        Pe.getPropertyValue(wy) !== Ne && (Ne ? Pe.setProperty(wy, Ne) : Pe.removeProperty(wy))
      },
      Gy = () => {
        const {
          t: ee
        } = (0, qe.D)(), {
          hideButtonHints: Pe
        } = (0, Re.n)(), Ne = (0, Le.z)(), [Me, ye] = (0, Ue.useState)(!1), [Ye, se] = (0, Ue.useState)([]), [he, ue] = (0, Ue.useState)(null), He = (0, Ue.useRef)(null), Xe = (0, Ue.useRef)(null);
        (0, Lq.i)(Ly.b, (ee => {
          ye(ee)
        })), (0, Lq.i)(py.m, (() => {
          var ee;
          null === (ee = Xe.current) || void 0 === ee || ee.call(Xe)
        }));
        const de = Ne && !Pe && !Me;
        return (0, Ue.useEffect)((() => {
          if (!de) return;
          let ee = null;
          const Pe = () => {
            const Pe = (() => {
                var ee;
                const Pe = xe.e.getActiveConsumerName(),
                  Ne = (0, py.e)();
                if (Ne) {
                  const ee = (0, Qe.i)(Ne),
                    Pe = "emoteWheel" === Ne && "wheel" === (0, Re.g)().emoteButton || !(0, me.F)(xe.e.getLastFrame().values, ee) ? {
                      glyphs: Ay("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ee],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Qe.s)(ee)],
                    labelKey: "controller:wheelChoose"
                  }, Pe, {
                    glyphs: Ay("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Me = (0, lM.c)();
                if (!Me || "focus" !== Pe && "cursor" !== Pe) return (0, py.b)(Qe.i);
                const qe = [],
                  ye = {
                    glyphs: Ay("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Ye = (0, Be.t)(Me.root),
                  te = Ye ? !(0, ae.t)(Ye) : Boolean(Me.layer.close),
                  se = !Ye && Me.layer.closeLabelKey ? Me.layer.closeLabelKey : ye.labelKey,
                  Le = te ? [{
                    ...ye,
                    labelKey: se
                  }] : [],
                  he = UN(Me.layer.kind) ? [{
                    glyphs: Ay("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Pe) return qe.push({
                  glyphs: Ay("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), qe.push({
                  glyphs: Ay("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), qe.push(...Le), qe.push(...he), qe.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), SM() && qe.push({
                  glyphs: Ay("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), qe;
                const ue = OM.getFocused();
                ue && (0, WM.b)(ue) ? qe.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : ue && (0, Be.A)(ue) ? qe.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : qe.push({
                  glyphs: Ay("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const He = ue ? null === (ee = HN(ue)) || void 0 === ee ? void 0 : ee.dataset.padSecondary : void 0;
                He && qe.push({
                  glyphs: Ay("menuSecondary"),
                  labelKey: He
                }), qe.push(...null !== ue && void 0 !== ue && ue.closest("[data-pad-friends-column]") ? [ye] : Le), qe.push(...he);
                const Xe = "home" === Me.layer.kind;
                if (eM(Me.root) || !gN(Me.root) && !PM(Me) ? Xe && qe.push({
                    glyphs: Ay("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : qe.push({
                    glyphs: Ay("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Xe && (qe.push(...ny("inventory", "controller:menusFriends")), He || qe.push({
                    glyphs: Ay("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), qe.push(...ny("pause", "general:menu")), qe.push(...ny("leaderboard", "controller:menusNotifications"))), "inGame" === le.d.get("gameState") && "popup" !== Me.layer.kind && (0, lN.u)()) {
                  const ee = (0, QN.m)(sN.h.stack()) && bN();
                  qe.push(...ny("leaderboard", ee ? "controller:menusLobby" : "controller:menusClose"))
                }
                return qe.push({
                  glyphs: Ay("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), qe
              })(),
              Ne = oy(He.current),
              Me = ((ee, Pe) => `${ee.map((ee=>`${ee.glyphs.join("+")}:${ee.labelKey}`)).join("|")}@${Pe}`)(Pe, Ne);
            Me !== ee && (ee = Me, (0, te.unstable_batchedUpdates)((() => {
              se(Pe), ue(Ne)
            }))), gy(He.current)
          };
          Pe(), Xe.current = Pe;
          const Ne = requestAnimationFrame(Pe),
            Me = setInterval(Pe, 150);
          return () => {
            Xe.current = null, cancelAnimationFrame(Ne), clearInterval(Me), gy(null)
          }
        }), [de]), (0, Ue.useLayoutEffect)((() => {
          if (!de) return;
          if (0 === Ye.length) return void gy(null);
          const ee = oy(He.current);
          ee === he ? gy(He.current) : ue(ee)
        }), [de, Ye, he]), de && 0 !== Ye.length ? (0, Te.jsx)("div", {
          ref: He,
          className: "PadButtonHintBar SmallTextBold",
          style: null === he ? void 0 : {
            bottom: he
          },
          "aria-hidden": !0,
          children: Ye.map((Pe => (0, Te.jsxs)("div", {
            className: "PadButtonHint",
            children: [Pe.glyphs.map((ee => (0, Te.jsx)(dq, {
              glyph: ee,
              className: "PadButtonHintGlyph"
            }, ee))), (0, Te.jsx)("span", {
              children: ee(Pe.labelKey)
            })]
          }, Pe.labelKey)))
        }) : null
      };
    var ry = Ne(2405);
    const By = [ae.c, "label", "[data-pad-slider]"].join(","),
      Cy = "data-pad-cursor-probe",
      fy = ee => {
        var Pe;
        const Ne = (ee => {
          const Pe = [];
          for (let Me = ee; Me && Me !== document.body && Me !== document.documentElement && (Pe.push(Me), !(Pe.length > 8)); Me = Me.parentElement);
          const Ne = document.documentElement.classList.contains(Le.r) ? Pe[Pe.length - 1] : void 0;
          null === Ne || void 0 === Ne || Ne.setAttribute(Cy, "");
          try {
            return Pe.map((ee => ({
              element: ee,
              cursor: getComputedStyle(ee).cursor
            })))
          } finally {
            null === Ne || void 0 === Ne || Ne.removeAttribute(Cy)
          }
        })(ee);
        if ("pointer" !== (null === (Pe = Ne[0]) || void 0 === Pe ? void 0 : Pe.cursor)) return null;
        let Me = 0;
        for (; Me + 1 < Ne.length && "pointer" === Ne[Me + 1].cursor;) Me++;
        return Ne[Me].element
      },
      Iy = (ee, Pe, Ne, Me) => {
        const qe = Me.root.contains(ee) ? Me.root : null;
        for (let ye = ee; ye && ye !== document.body && ye !== document.documentElement; ye = ye.parentElement) {
          if (ye instanceof HTMLElement && ze(ye, Pe) && ve(ye, Pe, Ne)) return ye;
          if (ye === qe) break
        }
        return "home" === Me.layer.kind || "gamePage" === Me.layer.kind ? ((ee, Pe) => {
          const Ne = document.scrollingElement;
          return Ne instanceof HTMLElement && ![document.documentElement, document.body].some((Pe => {
            const Ne = getComputedStyle(Pe),
              Me = "y" === ee ? Ne.overflowY : Ne.overflowX;
            return "hidden" === Me || "clip" === Me
          })) && ve(Ne, ee, Pe) ? Ne : null
        })(Pe, Ne) : null
      };
    const iy = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, he.e)(me.r), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ee = xe.e.register({
              name: "cursor",
              isActive: () => "cursor" === ZM(),
              onFrame: ee => {
                this.onFrame(ee)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ee => (0, xe.h)(ee) || ee === (0, Qe.i)("menuConfirm") && (0, Be.C)((0, Le.c)())
            }),
            Pe = (0, lM.f)((ee => {
              const Pe = ee.getRoot();
              Pe && this.layerPoints.delete(Pe), Pe === this.layerRoot && (this.layerRoot = null)
            })),
            Ne = se.l.subscribe("appManagerUpdated|activeInputDevice", (ee => {
              "gamepad" !== ee && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ee(), Pe(), se.l.unsubscribe(Ne), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Le.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Dx()
        }
        activate(ee) {
          this.active = !0, this.hidden = !1;
          const Pe = dM();
          !Pe || Pe.root && Pe.root !== ee.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ee), this.jumpTo(Pe.point))
        }
        jumpTo(ee) {
          this.state = {
            x: ee.x,
            y: ee.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Dx())
        }
        onFrame(ee) {
          const Pe = (0, lM.c)();
          if (!Pe) return;
          if (this.active || this.activate(Pe), this.followPage(Pe)) return;
          this.followLayer(Pe);
          const Ne = ee.wokeDevice ? (0, Le.c)() : null;
          if (Ne && this.jumpTo(Ne), !(0, Le.j)()) return void this.hide();
          const Me = (0, Qe.i)("menuToggleCursor");
          if (ee.wasPressed(Me)) return xe.e.consumeButton(Me), void XM(this.getHandoff(null));
          if (this.handBackToFocus(ee)) return;
          const qe = (0, Qe.i)("menuConfirm"),
            ye = (0, Qe.i)("menuSecondary");
          if (ee.wasPressed((0, Qe.i)("menuBack"))) return (0, Be.j)(Pe.root) || (0, Be.g)(Pe.root) || (0, lM.b)(), void this.Dx();
          if (qM(null, ee, Pe)) return ee.wasReleased(qe) && this.press && (this.updateHit(!1), this.updateConfirm(ee, qe)), void this.Dx();
          if (document.pointerLockElement) return void this.hide();
          const Ye = jM() ? {
              x: 0,
              y: 0
            } : (ee => {
              const Pe = (ee, Pe) => (ee ? 1 : 0) - (Pe ? 1 : 0);
              return {
                x: Pe(ee.isHeld("Right"), ee.isHeld("Left")),
                y: Pe(ee.isHeld("Down"), ee.isHeld("Up"))
              }
            })(ee),
            te = (0, Re.g)().moveDeadzone,
            le = ((ee, Pe) => {
              const Ne = (0, me.h)(ee, Ve(Pe));
              return Math.hypot(Ne.x, Ne.y)
            })(ee.leftStick, te) > 0 || 0 !== Ye.x || 0 !== Ye.y;
          if (this.hidden) {
            const Pe = ee.wasPressed(qe),
              Ne = ee.wasPressed(ye);
            if (!le && !Ze(ee.rightStick) && !Pe && !Ne && !ee.wokeDevice) return void this.Dx();
            if (this.hidden = !1, this.updateHit(!1), Pe || Ne) return Pe && (this.press = {
              kind: "ignored"
            }, ee.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Dx()
          }
          this.movePendingPageStart(le);
          const se = this.getPoint();
          this.state = Se(this.state, {
            stick: ee.leftStick,
            moveDeadzone: te,
            dpad: Ye,
            dtMs: ee.dtMs,
            cursorSpeedPercent: (0, Re.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const he = this.state.x !== se.x || this.state.y !== se.y,
            ue = [qe, ye].some((Pe => ee.wasPressed(Pe) || ee.wasReleased(Pe)));
          (he || ue || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(he), this.updateConfirm(ee, qe), this.updateSecondary(ee, ye), this.updateScroll(ee, Pe), this.Dx()
        }
        followPage(ee) {
          const Pe = "home" === ee.layer.kind || "gamePage" === ee.layer.kind,
            Ne = this.page;
          if (this.page = Pe ? {
              key: (0, lM.j)(ee.layer),
              root: ee.root
            } : null, !this.page || !Ne || Ne.root !== ee.root || Ne.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ee), "hybrid" === HM()) return mM = null, RM = null, hM.lock(), !0;
          const {
            key: Me
          } = this.page;
          return this.pendingPageStart = {
            root: ee.root,
            key: Me,
            returning: OM.notePageEnteredByCursor(Me),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ee) {
          const Pe = this.pendingPageStart;
          if (!Pe) return;
          if (ee || Pe.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Ne = Pe.returning ? OM.recallStop(Pe.root, Pe.key) : null;
          if (!Ne && Pe.returning && performance.now() - Pe.enteredAtMs < 1e3) return;
          const Me = null !== Ne && void 0 !== Ne ? Ne : OM.pickInitial(Pe.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Pe.enteredAtMs
          });
          Me && (this.pendingPageStart = null, this.jumpTo((0, Be.w)(Me)))
        }
        setLayer(ee) {
          this.layerRoot = ee.root, this.layerOrder = ee.order
        }
        followLayer(ee) {
          var Pe;
          if (ee.root === this.layerRoot) return;
          null !== (Pe = this.layerRoot) && void 0 !== Pe && Pe.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Ne = this.layerPoints.get(ee.root),
            Me = Ne && ee.order <= this.layerOrder ? Ne : OM.getLayerStartPoint(ee.root);
          this.setLayer(ee), this.jumpTo(Me)
        }
        getHandoff(ee) {
          var Pe;
          return {
            point: this.getPoint(),
            element: null !== (Pe = this.interactive) && void 0 !== Pe ? Pe : this.findDraggedSliderNearby(),
            direction: ee
          }
        }
        findDraggedSliderNearby() {
          const ee = this.draggedSlider;
          if (null === ee || void 0 === ee || !ee.isConnected) return null;
          const Pe = ee.getBoundingClientRect(),
            {
              y: Ne
            } = this.getPoint();
          return Ne >= Pe.top - 40 && Ne <= Pe.bottom + 40 ? ee : null
        }
        handBackToFocus(ee) {
          if (!jM()) return !1;
          const Pe = me.y.find((Pe => ee.wasPressed(Pe)));
          return !!Pe && (Ne = this.getHandoff(Pe), mM = QM(Ne), RM = null, hM.lock(), xe.e.handOffHeldInput(), !0);
          var Ne
        }
        getAssistContext() {
          const ee = this.interactive;
          if (null === ee || void 0 === ee || !ee.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Pe = ee.getBoundingClientRect();
          if (Pe.width > .4 * window.innerWidth || Pe.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ne = (0, Re.g)().cursorMagnetism && !(0, ry.h)(ee) && !ee.closest("[data-pad-slider]"),
            Me = this.magnet && this.magnet !== ee && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Pe;
          return {
            overInteractive: !0,
            magnetTarget: Ne ? {
              x: Me.left + Me.width / 2,
              y: Me.top + Me.height / 2
            } : null
          }
        }
        updateHit(ee) {
          this.lastHitTestMs = performance.now();
          const Pe = this.getPoint(),
            Ne = document.elementFromPoint(Pe.x, Pe.y),
            Me = Ne && !(0, He.m)(Ne) && (ee => {
              var Pe;
              const Ne = (0, lM.c)();
              return !(Ne && !Ne.root.contains(ee) && !ee.closest(".tooltip-container")) || !(null !== (Pe = document.getElementById("root")) && void 0 !== Pe && Pe.contains(ee))
            })(Ne) ? Ne : null;
          if (Me !== this.hit) return (0, Be.n)(this.hit, Me, Pe), this.hit = Me, void this.setInteractive(Me ? (ee => {
            const Pe = ee.closest(By);
            if (Pe) {
              var Ne, Me;
              const ee = null !== (Ne = null === (Me = Pe.parentElement) || void 0 === Me ? void 0 : Me.closest("[data-pad-focusable]")) && void 0 !== Ne ? Ne : Pe;
              return (0, ae.t)(ee) ? {
                element: null,
                magnet: null
              } : {
                element: ee,
                magnet: Pe
              }
            }
            const qe = fy(ee);
            return {
              element: qe,
              magnet: qe
            }
          })(Me) : {
            element: null,
            magnet: null
          });
          ee && Me && (0, Be.n)(Me, Me, Pe)
        }
        setInteractive(ee) {
          let {
            element: Pe,
            magnet: Ne
          } = ee;
          this.interactive = Pe, this.magnet = Ne
        }
        clearHover() {
          this.hit && (0, Be.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ee = this.hit;
          if (!ee || (0, Be.A)(ee)) return {
            kind: "ignored"
          };
          const Pe = (0, WM.b)(ee),
            Ne = ee.closest("[data-pad-slider]");
          return Pe && Ne ? {
            kind: "slider",
            slider: Ne,
            adjuster: Pe
          } : ((0, Be.o)(ee, this.getPoint()), {
            kind: "pointer",
            target: ee
          })
        }
        applySliderFraction(ee) {
          var Pe;
          const Ne = ee.slider.getBoundingClientRect(),
            Me = Ne.height > Ne.width,
            qe = null === (Pe = ee.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect(),
            ye = qe ? Me ? qe.height : qe.width : 0,
            Ye = (Me ? Ne.height : Ne.width) - ye;
          if (Ye <= 0) return;
          const te = Me ? Ne.bottom - ye / 2 - this.state.y : this.state.x - Ne.left - ye / 2;
          ee.adjuster.setFraction(Math.max(0, Math.min(1, te / Ye)))
        }
        updateConfirm(ee, Pe) {
          ee.wasPressed(Pe) && (this.press = ee.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Ne = this.press;
          if (!Ne) return;
          if (ee.isHeld(Pe)) return "slider" === Ne.kind && this.applySliderFraction(Ne), void this.updateRepeat();
          this.press = null;
          const Me = this.repeated;
          if (this.endRepeat(), !ee.wasReleased(Pe)) return void this.endPressWithoutClick(Ne);
          const qe = this.getPoint(),
            ye = this.hit;
          if ("slider" === Ne.kind && Ne.adjuster.endDrag(), "pointer" === Ne.kind) {
            const ee = null !== ye && void 0 !== ye ? ye : Ne.target.isConnected ? Ne.target : null;
            ee && (0, Be.p)(ee, qe);
            const Pe = ye && Ne.target.isConnected && !Me ? ((ee, Pe) => {
              for (let Ne = ee; Ne; Ne = Ne.parentElement)
                if (Ne.contains(Pe)) return Ne;
              return null
            })(Ne.target, ye) : null;
            Pe && (OM.noteCursorActivation(Pe), (0, He.f)(Pe, new MouseEvent("click", (0, Be.K)(qe, 0, 0))), (0, Be.i)(Pe), (0, Be.J)(Pe) && (0, Be.G)(Pe))
          }
        }
        beginRepeat() {
          var ee, Pe, Ne;
          const Me = null !== (ee = null === (Pe = this.hit) || void 0 === Pe ? void 0 : Pe.closest("[data-pad-repeat]")) && void 0 !== ee ? ee : null;
          this.repeatStop = Me, this.repeatKey = null !== (Ne = null === Me || void 0 === Me ? void 0 : Me.getAttribute("data-pad-repeat")) && void 0 !== Ne ? Ne : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ee = this.repeatStop;
          if (!ee) return;
          const Pe = this.hit;
          ee.isConnected && !(0, ae.t)(ee) && ee.getAttribute("data-pad-repeat") === this.repeatKey && Pe && ee.contains(Pe) ? ee.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, OM.noteCursorActivation(ee), (0, He.f)(ee, new MouseEvent("click", (0, Be.K)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ee) {
          "slider" === ee.kind && ee.adjuster.endDrag(), "pointer" === ee.kind && ee.target.isConnected && (0, Be.p)(ee.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ee, Pe) {
          ee.wasPressed(Pe) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ee.isHeld(Pe) && (this.secondaryArmed = !1, ee.wasReleased(Pe) && this.hit && (0, Be.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ee, Pe) {
          const Ne = je(ee.rightStick, ee.dtMs);
          if (0 === Ne.x && 0 === Ne.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Ne.x,
            y: this.scrollRemainder.y + Ne.y
          };
          const Me = Math.trunc(this.scrollRemainder.x),
            qe = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Me,
            y: this.scrollRemainder.y - qe
          };
          const ye = this.hit;
          if (!ye) return;
          let Ye = !1;
          if (0 !== qe) {
            const ee = Iy(ye, "y", qe > 0 ? 1 : -1, Pe);
            ee && (ee.scrollBy({
              top: qe,
              behavior: "instant"
            }), Ye = !0)
          }
          if (0 !== Me) {
            const ee = Iy(ye, "x", Me > 0 ? 1 : -1, Pe);
            ee && (ee.scrollBy({
              left: Me,
              behavior: "instant"
            }), Ye = !0)
          }
          Ye && (this.lastHitTestMs = -1 / 0)
        }
        Dx() {
          fe.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Oy = () => {
        const ee = (0, Ue.useMemo)((() => new Ge), []),
          Pe = (0, Le.z)();
        return (0, Ue.useEffect)((() => {
          if (!Pe) return;
          let Ne = 0,
            Me = {
              of: null,
              atMs: 0,
              list: []
            };
          const qe = document.getElementsByClassName(KM),
            ye = ee => {
              for (const Pe of [...qe]) Pe !== ee && Pe.classList.remove(KM)
            },
            Ye = () => {
              var Pe;
              Ne = requestAnimationFrame(Ye);
              const qe = (() => {
                const ee = OM.getFocused();
                if (OM.isActive() && null !== ee && void 0 !== ee && ee.isConnected) return ee;
                const Pe = iy.getHighlighted();
                return null !== Pe && void 0 !== Pe && Pe.isConnected ? Pe : null
              })();
              ye(qe), qe && !qe.classList.contains(KM) && qe.classList.add(KM);
              const te = null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.closest("[data-pad-reticle-box]")) && void 0 !== Pe ? Pe : qe;
              ee.show(te ? ((ee, Pe) => {
                let Ne = ee.left,
                  Me = ee.top,
                  qe = ee.right,
                  ye = ee.bottom;
                for (const Ye of Pe) {
                  if (!Ye) continue;
                  const ee = Ae(Ye);
                  Ne = Math.max(Ne, ee.left), Me = Math.max(Me, ee.top), qe = Math.min(qe, ee.right), ye = Math.min(ye, ee.bottom)
                }
                return qe <= Ne || ye <= Me ? null : {
                  left: Ne,
                  top: Me,
                  width: qe - Ne,
                  height: ye - Me
                }
              })(te.getBoundingClientRect(), (ee => {
                const Pe = performance.now();
                return (Me.of !== ee || Pe - Me.atMs > 500) && (Me = {
                  of: ee,
                  atMs: Pe,
                  list: [We(ee, "y"), We(ee, "x")]
                }), Me.list
              })(te)) : null)
            };
          return Ne = requestAnimationFrame(Ye), () => {
            cancelAnimationFrame(Ne), ye(null), ee.hide()
          }
        }), [Pe, ee]), (0, Te.jsx)(re, {
          placer: ee,
          className: "PadFocusRing"
        })
      },
      cy = (ee, Pe) => {
        ee.style.transform = `translate3d(${Pe.x}px, ${Pe.y}px, 0)`, ee.classList.toggle("Visible", Pe.visible), ee.classList.toggle("Pressed", Pe.pressed)
      },
      ay = () => {
        const ee = (0, Ue.useRef)(null);
        return (0, Ue.useEffect)((() => {
          const Pe = fe.subscribe((Pe => {
            ee.current && cy(ee.current, Pe)
          }));
          return ee.current && cy(ee.current, fe.get()), Pe
        }), []), (0, Te.jsx)("div", {
          ref: ee,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Te.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      by = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      eY = "PadOverThirdParty",
      PY = new Set(by.map((ee => ee.id))),
      NY = () => {
        const ee = by.map((ee => {
            let {
              id: Pe,
              find: Ne,
              startSelectors: Me
            } = ee;
            return (0, lM.g)({
              id: Pe,
              kind: "popup",
              getRoot: () => {
                const ee = Ne(),
                  Pe = ee ? ((ee, Pe) => {
                    var Ne;
                    for (const Me of Pe) {
                      const Pe = ee.querySelector(Me);
                      if (Pe) return Pe
                    }
                    return null !== (Ne = [...ee.querySelectorAll("button")].find((ee => !ee.matches(".fc-cta-consent")))) && void 0 !== Ne ? Ne : null
                  })(ee, Me) : null;
                if (ee && Pe && !Pe.hasAttribute("data-pad-default-focus")) {
                  for (const Pe of ee.querySelectorAll("[data-pad-default-focus]")) Pe.removeAttribute("data-pad-default-focus");
                  for (const Pe of ee.querySelectorAll("[data-pad-hint-bar-avoid]")) Pe.removeAttribute("data-pad-hint-bar-avoid");
                  Pe.setAttribute("data-pad-default-focus", ""), ((ee, Pe) => {
                    let Ne = ee;
                    for (let Me = ee.parentElement; Me && Pe.contains(Me) && !(Me.getBoundingClientRect().height >= window.innerHeight / 2); Me = Me.parentElement) Ne = Me;
                    return Ne
                  })(Pe, ee).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ee
              },
              close: null,
              memoryKey: null
            })
          })),
          Pe = document.documentElement,
          Ne = Ye.i.onFrame((() => {
            const ee = (0, Le.j)() ? (0, lM.c)() : null,
              Ne = !!ee && (Me = ee.layer, PY.has(Me.id));
            var Me;
            Pe.classList.contains(eY) !== Ne && Pe.classList.toggle(eY, Ne)
          }));
        return () => {
          for (const Pe of ee) Pe();
          Ne(), Pe.classList.remove(eY)
        }
      },
      MY = "PadLargePointer",
      qY = () => {
        (0, Ue.useEffect)((() => {
          const ee = (0, He.j)(document.body),
            Pe = OM.install(),
            Ne = iy.install(),
            Me = NY();
          return () => {
            ee(), Pe(), Ne(), Me()
          }
        }), []);
        const {
          largePointer: ee
        } = (0, Re.n)(), Pe = (0, vy.v)() && ee;
        return (0, Ue.useEffect)((() => {
          if (Pe) return document.documentElement.classList.add(MY), () => {
            document.documentElement.classList.remove(MY)
          }
        }), [Pe]), (0, te.createPortal)((0, Te.jsxs)(Te.Fragment, {
          children: [(0, Te.jsx)(Gy, {}), (0, Te.jsx)(Oy, {}), (0, Te.jsx)(ay, {})]
        }), document.body)
      };
    var yY = Ne(12781),
      YY = Ne(12812),
      tY = Ne(12792);
    Ne(12841);
    const lY = (ee, Pe) => {
        const [Ne, Me] = (0, Ue.useState)(!1), [qe, ye] = (0, Ue.useState)(null), Ye = (0, Ue.useRef)(null), te = (0, Ue.useCallback)((ee => {
          Ye.current = ee, ye(ee)
        }), []), le = (0, Ue.useCallback)((() => {
          Me(!1), te(null)
        }), [te]), Qe = (0, Ue.useCallback)((() => {
          Me(!0)
        }), []), xe = (0, Ue.useCallback)(((ee, Pe) => {
          te((0, tY.E)(ee, Pe, Ye.current))
        }), [te]);
        return (0, Ue.useLayoutEffect)((() => (Pe(Ne), (0, py.u)(ee, Ne), se.l.Dx(py.m), () => {
          Pe(!1), (0, py.u)(ee, !1), se.l.Dx(py.m)
        })), [Ne, ee, Pe]), (0, Lq.i)("appManagerUpdated|activeInputDevice", (ee => {
          "gamepad" !== ee && le()
        })), (0, Lq.i)("appManagerUpdated|gameState", (ee => {
          "inGame" !== ee && le()
        })), (0, Lq.i)("appManagerUpdated|menuStack", (() => {
          (0, lN.r)() && le()
        })), {
          open: Ne,
          picked: qe,
          pickedRef: Ye,
          show: Qe,
          aim: xe,
          close: le
        }
      },
      sY = ee => {
        let {
          className: Pe,
          slotCount: Ne,
          picked: Me,
          slotLabel: qe,
          renderSlot: ye,
          centre: Ye,
          maskedSlot: te
        } = ee;
        const le = Array.from({
          length: Ne
        }, ((ee, Pe) => Pe));
        return (0, Te.jsx)("div", {
          className: Ee()("EmoteWheelOverlay PadRadialWheel", Pe),
          children: (0, Te.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * tY.q + "rem",
              height: 2 * tY.q + "rem"
            },
            children: [(0, Te.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${tY.n} ${tY.n}`,
              children: [le.map((ee => (0, Te.jsx)("path", {
                d: (0, tY.t)(ee, Ne, tY.e, tY.h, tY.k),
                className: Ee()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ee === Me
                }),
                "aria-label": qe(ee),
                "data-replay-mask-text": (null === te || void 0 === te ? void 0 : te(ee)) || void 0
              }, ee))), (0, Te.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: tY.e,
                cy: tY.e,
                r: tY.k
              }), (0, Te.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: tY.e,
                cy: tY.e,
                r: tY.h
              }), null !== Me && (0, Te.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, tY.t)(Me, Ne, tY.e, tY.h, tY.k)
              })]
            }), le.map((ee => {
              const Pe = (0, tY.y)(ee, Ne);
              return (0, Te.jsx)("div", {
                className: Ee()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ee === Me
                }),
                style: {
                  left: `calc(50% + ${tY.d*Math.cos(Pe)}rem)`,
                  top: `calc(50% + ${tY.d*Math.sin(Pe)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === te || void 0 === te ? void 0 : te(ee)) || void 0,
                children: ye(ee)
              }, ee)
            })), (0, Te.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Ye
            })]
          })
        })
      },
      QY = Yy.g.length,
      xY = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = lY("chat", nN.q), Ne = (0, Vy.n)(), Me = (0, Vy.k)(), ye = ee => void 0 !== Me[Yy.g[ee]];
        return (0, Lq.i)(nN.o, (() => {
          Pe.open || (0, yY.d)() || (0, YY.n)() || "inGame" !== le.d.get("gameState") || (0, lN.r)() || !(0, pN.d)() || Pe.show()
        })), (0, Lq.i)(nN.e, (ee => {
          Pe.open && Pe.aim(ee, QY)
        })), (0, Lq.i)(nN.k, (() => {
          var ee;
          if (!Pe.open) return;
          const Me = Pe.pickedRef.current;
          null !== Me ? Yy.i.claim(performance.now()) && (Pe.close(), null === (ee = (0, pN.d)()) || void 0 === ee || ee.sendLine(Ne[Me])) : Pe.close()
        })), (0, Lq.i)(nN.g, Pe.close), Pe.open ? (0, Te.jsx)(sY, {
          className: "QuickChatWheel",
          slotCount: QY,
          picked: Pe.picked,
          slotLabel: ee => Ne[ee],
          renderSlot: ee => Ne[ee],
          maskedSlot: ye,
          centre: null === Pe.picked ? ee("controller:quickChatPick") : (0, Te.jsx)("span", {
            "data-replay-mask-text": ye(Pe.picked) || void 0,
            children: Ne[Pe.picked]
          })
        }) : null
      },
      RY = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = lY("actionButton", YY.o), [Ne, Me] = (0, Ue.useState)([]);
        if ((0, Lq.i)(YY.j, (ee => {
            Pe.open || (0, yY.d)() || (0, nN.b)() || "inGame" !== le.d.get("gameState") || (0, lN.r)() || (Me(ee), Pe.show())
          })), (0, Lq.i)(YY.d, (ee => {
            Pe.open && Pe.aim(ee, Ne.length)
          })), (0, Lq.i)(YY.i, (() => {
            if (!Pe.open) return;
            const ee = Pe.pickedRef.current;
            Pe.close(), null !== ee && se.l.Dx(YY.k, Ne[ee])
          })), (0, Lq.i)(YY.e, Pe.close), !Pe.open) return null;
        const ye = null !== Pe.picked ? Ne[Pe.picked] : null;
        return (0, Te.jsx)(sY, {
          className: "ActionWheel",
          slotCount: Ne.length,
          picked: Pe.picked,
          slotLabel: Pe => {
            const Me = Ne[Pe];
            return "reload" === Me.kind ? ee("controller:gameplayReload") : "customButton" === Me.kind ? Me.description || Me.icon : "touchButton" === Me.kind && "string" === typeof Me.label ? Me.label : ""
          },
          renderSlot: ee => (0, Te.jsx)(Fq, {
            action: Ne[ee]
          }),
          centre: ye ? (0, Te.jsx)(Fq, {
            action: ye
          }) : ee("controller:actionWheelPick")
        })
      };
    var LY = Ne(99);
    const mY = () => ((0, Ue.useEffect)((() => {
        var ee, Pe;
        const Ne = (0, He.j)(document.getElementById("root")),
          Me = (0, Le.g)(),
          qe = (() => {
            const ee = [se.l.subscribe(bM.g, (() => {
                Mq("blockBreak")
              })), se.l.subscribe("damagedByOtherPlayer", (0, aM.j)((() => {
                Mq("damage")
              }))), se.l.subscribe("yourAttackHit", (0, aM.j)((ee => {
                let {
                  hitSelf: Pe
                } = ee;
                Pe || Mq("hit")
              })))],
              Pe = Ye.i.onActivePadChanged((ee => {
                ee && Mq("connect")
              }));
            return () => {
              for (const Pe of ee) se.l.unsubscribe(Pe);
              Pe()
            }
          })(),
          ye = (() => {
            const ee = new sq({
              getVisitId: lq.getVisitSessionId,
              peekVisitId: lq.peekVisitSessionId,
              readReportedVisitId: () => {
                const ee = tq.n.getItem(Qq);
                return "string" === typeof ee ? ee : null
              },
              writeReportedVisitId: ee => {
                tq.n.setItem(Qq, ee)
              },
              isPadActive: Le.j,
              getPadFamily: () => {
                var ee, Pe;
                return null !== (ee = null === (Pe = Ye.i.getActivePad()) || void 0 === Pe ? void 0 : Pe.family) && void 0 !== ee ? ee : null
              },
              canReport: yq.isBloxdGa4Ready,
              getInputType: Yq.d,
              Tx: yq.logControllerUsedToGtag
            });
            let Pe = 0,
              Ne = null;
            const Me = qe => {
                null === Ne && ("notReady" !== ee.check(qe) || null !== Ne || Pe >= 20 || (Pe++, Ne = setTimeout((() => {
                  Ne = null, Me(!1)
                }), 3e3)))
              },
              qe = se.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Me(!0)
              })),
              ye = (0, lq.onVisitStarted)((() => {
                Pe = 0, Me(!0)
              }));
            return () => {
              se.l.unsubscribe(qe), ye(), null !== Ne && clearTimeout(Ne)
            }
          })(),
          te = Ye.i.onFrame(((ee, Pe, Ne) => {
            const Me = (0, Le.p)(ee, Ne);
            xe.e.dispatch(ee, Pe, Me)
          }));
        let Qe = null !== (ee = null === (Pe = Ye.i.getActivePad()) || void 0 === Pe ? void 0 : Pe.family) && void 0 !== ee ? ee : null;
        const me = Ye.i.onActivePadChanged((ee => {
            var Pe, Ne;
            (xe.e.reset(), (0, Le.t)(), se.l.Dx(Ye.e, ee), (null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== Pe ? Pe : null) !== Qe) && (Qe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.family) && void 0 !== Ne ? Ne : null, se.l.Dx(Re.e, (0, Re.g)()));
            !ee && (0, Le.j)() && (0, Le.v)(le.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          he = () => {
            "visible" !== document.visibilityState && xe.e.clear()
          },
          ue = () => {
            xe.e.clear()
          };
        document.addEventListener("visibilitychange", he), window.addEventListener("blur", ue), Ye.i.start(), (0, qq.o)();
        const Xe = null;
        return () => {
          Ne(), Me(), qe(), ye(), te(), me(), document.removeEventListener("visibilitychange", he), window.removeEventListener("blur", ue), Ye.i.stop(), null === Xe || void 0 === Xe || Xe()
        }
      }), []), (0, Te.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Te.jsx)(kq, {}), (0, Te.jsx)(wq, {}), (0, Te.jsx)(Eq, {}), (0, Te.jsx)(Dy, {}), (0, Te.jsx)(qY, {}), (0, Te.jsx)(xY, {}), (0, Te.jsx)(RY, {})]
      })),
      hY = () => LY.featureFlags.useControllerSupport ? (0, Te.jsx)(mY, {}) : null;
    var uY = Ne(12163),
      HY = Ne(12843);
    const XY = new Set(qq.k),
      dY = ee => `${HY.h}${(0,Re.j)()}/${ee}`,
      VY = ee => {
        if (!(0, HY.g)(ee)) return null;
        const [Pe, Ne] = ee.slice(HY.h.length).split("/");
        return (0, uY.e)(Pe) && XY.has(Ne) ? (0, qq.g)(Pe, Ne) : null
      };
    var FY = Ne(12845);
    const SY = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Le.z)(), {
          gameState: Ne,
          isUiHidden: Me
        } = (0, le.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: ye,
          sneakMode: Ye
        } = (0, Re.n)(), [te, se] = (0, Ue.useState)(FY.d);
        return (0, Lq.i)(Wq.y, se), Pe && !Me && "inGame" === Ne && te ? (0, Te.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!ye && (0, Te.jsx)(dq, {
            glyph: (0, Qe.i)("toggle" === Ye ? "sneak" : "sneakToggle")
          }), (0, Te.jsx)("span", {
            children: ee("controller:gameplaySneaking")
          })]
        }) : null
      },
      ZY = 12,
      jY = ee => {
        let {
          trigger: Pe,
          className: Ne,
          children: Me
        } = ee;
        const qe = (0, Ue.useRef)(null);
        return (0, Ue.useEffect)((() => {
          let ee = 0;
          const Ne = We(Pe, "y"),
            Me = () => {
              ee = requestAnimationFrame(Me);
              const ye = qe.current;
              if (!ye || null === Pe || void 0 === Pe || !Pe.isConnected) return;
              const {
                left: Ye,
                top: te
              } = function(ee, Pe, Ne) {
                let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const ye = ee.left + ee.width / 2,
                  Ye = Math.max(ZY, Ne.width - ZY - Pe.width),
                  te = Math.min(Math.max(ye - Pe.width / 2, ZY), Ye),
                  le = Ne.height - Me;
                let se = 0,
                  Qe = le;
                if (qe) {
                  const ee = Math.max(0, qe.top),
                    Me = Math.min(le, qe.bottom);
                  Me - ee >= Math.max(Ne.height / 2, Pe.height + 24) && (se = ee, Qe = Me)
                }
                const xe = ee.top + ee.height / 2 < (se + Qe) / 2 ? Qe - ZY - Pe.height : se + ZY;
                return {
                  left: te,
                  top: Math.max(ZY, xe)
                }
              }(Pe.getBoundingClientRect(), {
                width: ye.offsetWidth,
                height: ye.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(wy)) || 0, null !== Ne && void 0 !== Ne && Ne.isConnected ? Ne.getBoundingClientRect() : null);
              ye.style.transform = `translate3d(${Math.round(Ye)}px, ${Math.round(te)}px, 0)`, ye.style.visibility = "visible"
            };
          return Me(), () => {
            cancelAnimationFrame(ee)
          }
        }), [Pe]), (0, Te.jsx)("div", {
          ref: qe,
          className: Ne,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Me
        })
      };
    var KY = Ne(1874),
      zY = Ne(12849),
      WY = Ne(1974),
      kY = Ne(4304),
      DY = Ne(12851),
      JY = Ne(12855);
    const vY = {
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
      pY = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Le.z)(), Ne = (0, zY.c)(), Me = (0, Aq.j)("_tasks"), ye = (0, Aq.j)("_availableLeaderboards");
        if (!Pe) return null;
        const Ye = (ee => {
          let {
            hasShop: Pe,
            hasTasksOrLeaderboards: Ne,
            canInvite: Me
          } = ee;
          const qe = [];
          return Pe && qe.push("shop"), Ne && qe.push("tasks"), Me && qe.push("invite"), qe.push("leave"), qe
        })({
          hasShop: Ne,
          hasTasksOrLeaderboards: !(!Me && !ye),
          canInvite: (0, kY.d)()
        });
        return (0, Te.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Ye.map((Pe => {
            const {
              icon: Ne,
              labelKey: Me
            } = vY[Pe], qe = "leave" === Pe ? WY.R : WY.e;
            return (0, Te.jsx)(qe, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ee => {
                  switch (ee) {
                    case "shop":
                      return se.l.Dx(JY.i), void sN.h.openPage(tN.k.SHOP);
                    case "tasks":
                      return void sN.h.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, kY.f)();
                    case "leave":
                      (0, DY.b)()
                  }
                })(Pe)
              },
              children: (0, Te.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Te.jsx)(KY.b, {
                  name: Ne
                }), (0, Te.jsx)("span", {
                  children: ee(Me)
                })]
              })
            }, Pe)
          }))
        })
      };
    var AY = Ne(2617);
    const nY = me.v,
      UY = ["forward", "backward", "left", "right", "sprint"],
      wY = ee => ee.ctrlKey || ee.altKey || "Alt" === ee.key || "ArrowUp" === ee.key || "ArrowDown" === ee.key || "Tab" === ee.code || "/" === ee.key || "Slash" === ee.code;
    class EY {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(me.U).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ee) {
        this.armed = ee
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Pe ? !ee.repeat && this.swallowedKeys.delete(ee.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ee.code),
          continues: !1
        } : "Escape" === ee.key || ee.repeat && !this.swallowedKeys.has(ee.code) ? {
          swallow: !1,
          continues: !1
        } : Ne ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ee.code), {
          swallow: !0,
          continues: (0, Le.h)(ee)
        })
      }
      onKeyUp(ee) {
        return this.swallowedKeys.delete(ee.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qe = (0, me.q)(ee.values, this.previousHeld),
          ye = null === Ne ? -1 : (0, me.i)(Ne),
          Ye = ye >= 0 && qe[ye] && !this.previousHeld[ye],
          te = qe.some(((ee, Pe) => ee && !this.previousHeld[Pe] && Pe !== ye)),
          le = Math.hypot(ee.leftStick.x, ee.leftStick.y) >= nY,
          se = Math.hypot(ee.rightStick.x, ee.rightStick.y) >= nY,
          Qe = le && !this.leftStickWasPressed || se && !this.rightStickWasPressed;
        this.previousHeld = qe, this.leftStickWasPressed = le, this.rightStickWasPressed = se;
        let xe = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, xe = !0);
        const Re = !Pe && Ye && !Me,
          Le = !Re && this.armed && !Pe && (te || Qe);
        return (Re || Le) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Le, xe = !0), {
          continues: Le,
          back: Re,
          consumeHeld: xe
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const TY = new Set([...AY.o, ...AY.M]),
      oY = ee => ((ee, Pe, Ne) => {
        const Me = Object.keys(Pe).filter((Me => !Ne.has(Me) && Pe[Me].includes(ee)));
        return Me.length > 0 && Me.every((ee => UY.includes(ee)))
      })(ee, AY.D, TY),
      gY = (ee, Pe, Ne) => {
        const Me = new EY,
          qe = ee => {
            if (!ee.isTrusted) return;
            const {
              swallow: Ne,
              continues: qe
            } = Me.onKeyDown(ee, !(0, Le.G)(ee) || (0, cM.h)() || (0, lN.r)(), oY(ee.code));
            Ne && (ee.stopImmediatePropagation(), wY(ee) && ee.preventDefault()), qe && ((0, Le.v)("keyboardMouse"), Pe())
          },
          ye = ee => {
            ee.isTrusted && Me.onKeyUp(ee) && (ee.stopImmediatePropagation(), wY(ee) && ee.preventDefault())
          },
          te = () => {
            Me.forgetKeys()
          };
        window.addEventListener("keydown", qe, !0), window.addEventListener("keyup", ye, !0), window.addEventListener("blur", te);
        const le = Ye.i.onFrame((ee => {
            const qe = xe.e.getActiveConsumerName(),
              ye = Ne(),
              Ye = ye ? (0, Qe.i)("menuBack") : null,
              te = null !== qe && "gameplay" !== qe,
              {
                continues: le,
                back: se,
                consumeHeld: me
              } = Me.onPadFrame(ee, te, Ye, (0, Le.n)(ee));
            if (me) {
              const ee = (0, Re.g)().swapSticks ? "right" : "left";
              xe.e.consumeAllHeld(Me.consumeLeavesMoveStick() ? ee : null)
            }
            se ? null === ye || void 0 === ye || ye() : le && Pe()
          })),
          se = (0, cM.l)(`pressToContinue:${ee}`, (() => Me.blocksGameplay()));
        return {
          setArmed: ee => {
            Me.setArmed(ee)
          },
          dispose: () => {
            window.removeEventListener("keydown", qe, !0), window.removeEventListener("keyup", ye, !0), window.removeEventListener("blur", te), le(), se()
          }
        }
      };
    var GY = Ne(10286),
      rY = Ne(6440),
      BY = Ne(5255),
      CY = Ne(12165);
    const fY = ee => {
        let {
          text: Pe
        } = ee;
        return (0, Te.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Pe
        })
      },
      IY = ee => {
        let {
          label: Pe,
          hint: Ne,
          options: Me,
          value: ye,
          onChange: Ye
        } = ee;
        const {
          t: te
        } = (0, qe.D)();
        return (0, Te.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Te.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Te.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Te.jsx)("div", {
                className: "SliderText",
                children: Pe
              }), Ne && (0, Te.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Ne
              })]
            }), (0, Te.jsx)(BY.d, {
              options: Me.map((ee => ({
                label: "label" in ee ? ee.label : te(ee.labelKey),
                value: ee.value
              }))),
              value: ye,
              onChange: ee => {
                Ye(ee.value)
              }
            })]
          })
        })
      },
      iY = ee => {
        let {
          settingKey: Pe,
          label: Ne,
          range: Me,
          format: qe
        } = ee;
        const ye = (0, Re.n)();
        return (0, Te.jsx)(GY.i, {
          name: Ne,
          min: Me.min,
          max: Me.max,
          step: Me.step,
          padStep: Me.step,
          initValue: ye[Pe],
          format: qe,
          onChange: ee => {
            (0, Re.l)({
              [Pe]: (0, CY.u)(ee, Me)
            })
          }
        })
      };
    var OY = Ne(12857),
      cY = Ne(12860);
    const aY = ee => ee instanceof DOMException && ("SecurityError" === ee.name || "NotAllowedError" === ee.name),
      bY = ee => {
        const [Pe] = [...ee.controllers].sort(((ee, Pe) => cY.t[ee] - cY.t[Pe]));
        return cY.p[Pe]
      },
      et = ee => {
        (0, OY.d)().allowPhoneMotion().catch((Pe => {
          ee && aY(Pe) ? ee() : console.warn("Could not enable the motion sensor", Pe)
        }))
      },
      Pt = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Nt = ee => {
        let {
          status: Pe
        } = ee;
        const {
          t: Ne
        } = (0, qe.D)(), [Me, ye] = (0, Ue.useState)(null), Ye = `${Pe.controllers.join(",")}|${Pe.phoneMotion}`;
        (0, Ue.useEffect)((() => {
          ye(null)
        }), [Ye]);
        const te = () => {
          (0, OY.d)().connectController().then((ee => {
            ye(ee > 0 ? "openFailed" : null)
          })).catch((ee => {
            aY(ee) ? ye("needsClick") : console.warn("Could not connect motion controller", ee)
          }))
        };
        if (Pe.hidSupported) {
          let ee = Ne("controller:settingsGyroConnectHint");
          return "needsClick" === Me ? ee = Ne("controller:settingsGyroConnectNeedsClick") : "openFailed" === Me ? ee = Ne("controller:settingsGyroOpenFailed") : Pe.controllers.length > 0 && (ee = Ne("controller:settingsGyroConnected", {
            name: bY(Pe)
          })), (0, Te.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Te.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Te.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ee
              }), (0, Te.jsx)(WY.e, {
                onClick: te,
                children: Ne("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Pe.phoneMotion) return (0, Te.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Te.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Me && (0, Te.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Ne("controller:settingsGyroAllowNeedsTap")
            }), (0, Te.jsx)(WY.e, {
              onClick: () => {
                et((() => {
                  ye("needsTap")
                }))
              },
              children: Ne("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const le = Pt[Pe.phoneMotion];
        return le ? (0, Te.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Ne(le)
        }) : null
      },
      Mt = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Re.n)(), Ne = (0, OY.f)(), Me = (0, Le.D)(), ye = !Ne.hidSupported && Ne.phoneSupported && !Ne.padConnected, Ye = (Ne.hidSupported || Ne.phoneSupported) && !ye, te = (0, Qe.i)("pause");
        return (0, Te.jsxs)(Te.Fragment, {
          children: [(0, Te.jsx)(fY, {
            text: ee("controller:settingsGyro")
          }), ye && (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroPhoneNeedsController")
          }), !Ye && !ye && (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee(Ne.hidBlocked || Ne.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Ye && (0, Te.jsx)(GY.d, {
            label: ee(Ne.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Pe.gyroAiming,
            onClick: ee => {
              var Pe, Ne;
              (0, Re.l)({
                gyroAiming: ee
              });
              const Me = null === (Pe = null === (Ne = navigator.userActivation) || void 0 === Ne ? void 0 : Ne.isActive) || void 0 === Pe || Pe;
              if (!ee || !Me) return;
              const qe = (0, OY.d)(),
                ye = qe.getStatus();
              ye.hidSupported ? qe.connectControllerIfNoneGranted().catch((ee => {
                console.warn("Motion controller picker unavailable", ee)
              })) : "needsPermission" === ye.phoneMotion && et()
            },
            circleInfoText: ee(Ne.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Ye && Ne.hidSupported && (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsGyroSteamHint")
          }), Ye && Pe.gyroAiming && (0, Te.jsxs)(Te.Fragment, {
            children: [(0, Te.jsx)(Nt, {
              status: Ne
            }), (0, Te.jsx)(iY, {
              settingKey: "gyroSensitivity",
              label: ee("controller:settingsGyroSensitivity"),
              range: CY.Q,
              format: CY.H
            }), (0, Te.jsx)(IY, {
              label: ee("controller:settingsGyroActivation"),
              hint: "aiming" === Pe.gyroActivation && (0, Te.jsx)(rY.d, {
                text: ee("controller:settingsGyroAimingHint", {
                  button: rY.h
                }),
                glyph: (0, Qe.i)("use")
              }),
              options: CY.O,
              value: Pe.gyroActivation,
              onChange: ee => {
                (0, Re.l)({
                  gyroActivation: ee
                })
              }
            }), "button" === Pe.gyroActivation && (0, Te.jsx)(IY, {
              label: ee("controller:settingsGyroButton"),
              hint: ee("controller:settingsGyroButtonHint"),
              options: CY.o.filter((ee => ee !== te || ee === Pe.gyroButton)).map((ee => ({
                label: Xq(Me, ee),
                value: ee
              }))),
              value: Pe.gyroButton,
              onChange: ee => {
                (0, Re.l)({
                  gyroButton: ee
                })
              }
            })]
          })]
        })
      };
    var qt = Ne(2225);
    const yt = () => {
      const {
        t: ee
      } = (0, qe.D)(), Pe = (0, Re.n)(), Ne = (0, Le.D)();
      return (0, Te.jsxs)(Te.Fragment, {
        children: [(0, Te.jsx)(fY, {
          text: ee("controller:settingsAccessibility")
        }), (0, Te.jsx)(GY.d, {
          label: ee("controller:settingsSwapConfirmBack"),
          checked: (0, Qe.D)(Pe.swapConfirmBack, Ne),
          onClick: ee => {
            (0, Re.l)({
              swapConfirmBack: ee === (0, Qe.D)(null, Ne) ? null : ee
            }), qt.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ee("controller:settingsSwapConfirmBackInfo")
        }), (0, Te.jsx)(IY, {
          label: ee("controller:settingsButtonRepeat"),
          hint: ee("controller:settingsButtonRepeatHint"),
          options: CY.n,
          value: Pe.buttonRepeat,
          onChange: ee => {
            (0, Re.l)({
              buttonRepeat: ee
            })
          }
        }), (0, Te.jsx)(IY, {
          label: ee("controller:settingsTapHoldTime"),
          hint: ee("controller:settingsTapHoldTimeHint"),
          options: CY.wb,
          value: Pe.tapHoldTime,
          onChange: ee => {
            (0, Re.l)({
              tapHoldTime: ee
            })
          }
        }), (0, Te.jsx)(IY, {
          label: ee("controller:settingsEmoteButton"),
          hint: ee("wheel" === Pe.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: CY.C,
          value: Pe.emoteButton,
          onChange: ee => {
            (0, Re.l)({
              emoteButton: ee
            })
          }
        }), (0, Te.jsx)(IY, {
          label: ee("controller:settingsAttackMode"),
          hint: ee("toggle" === Pe.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: CY.l,
          value: Pe.attackMode,
          onChange: ee => {
            (0, Re.l)({
              attackMode: ee
            })
          }
        }), (0, Te.jsx)(GY.d, {
          label: ee("controller:settingsLargePointer"),
          checked: Pe.largePointer,
          onClick: ee => {
            (0, Re.l)({
              largePointer: ee
            })
          },
          circleInfoText: ee("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Yt = Ne(12866);
    const tt = new class {
        constructor(ee) {
          this.router = ee, this.current = null
        }
        claim(ee, Pe) {
          const Ne = this.current;
          Ne && (this.current = null, Ne.release(), Ne.onTakenOver());
          const Me = this.router.register({
              ...ee,
              name: "capture"
            }),
            qe = {
              release: Me,
              onTakenOver: Pe
            };
          return this.current = qe, () => {
            this.current === qe && (this.current = null), Me()
          }
        }
      }(xe.e),
      lt = ee => {
        (0, Ue.useEffect)((() => {
          if (!ee) return;
          const Pe = ee();
          let Ne = !1;
          const Me = () => {
              Ne || (Ne = !0, Pe.onEnd())
            },
            qe = tt.claim({
              isActive: () => !Ne,
              onFrame: ee => {
                Pe.onFrame(ee, Me)
              }
            }, Me),
            ye = void 0 === Pe.timeoutMs ? void 0 : window.setTimeout(Me, Pe.timeoutMs),
            Ye = ee => {
              "Escape" === ee.key && (ee.preventDefault(), ee.stopPropagation(), Me())
            };
          return window.addEventListener("keydown", Ye, !0), () => {
            Ne = !0, qe(), window.clearTimeout(ye), window.removeEventListener("keydown", Ye, !0)
          }
        }), [ee])
      },
      st = ee => {
        let {
          row: Pe,
          capturing: Ne,
          onCapture: Me,
          holdFillRef: ye,
          onRebind: Ye,
          swapped: te
        } = ee;
        const {
          t: le
        } = (0, qe.D)();
        if ("fixed" === Pe.kind) return (0, Te.jsx)(Sy.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Te.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Te.jsx)("div", {
              className: "ControlName",
              children: le(Pe.labelKey)
            }), (0, Te.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Te.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Te.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Te.jsx)(dq, {
                    glyph: "move" === Pe.stick ? (0, Qe.o)() : (0, Qe.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: se
        } = Pe, xe = (0, Qe.i)(se), Re = (0, Qe.k)(se), Le = xe !== Re && (0, Qe.e)(se, Re);
        return (0, Te.jsxs)(Sy.e, {
          level: 2,
          surface: "panel",
          className: Ee()("ControlRow PadControlRow", {
            Capturing: Ne
          }),
          children: [(0, Te.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Te.jsx)("div", {
              className: "ControlName",
              children: le(CY.i[se])
            }), (0, Te.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Ne && (0, Te.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Te.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Me(se)
                  },
                  children: (0, Te.jsx)(dq, {
                    glyph: xe
                  })
                }), Le && (0, Te.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: le("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ye(se, Re)
                  },
                  children: (0, Te.jsx)(KY.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), Ne && (0, Te.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Te.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Te.jsx)("span", {
                    children: le("controller:settingsCapturePrompt")
                  }), (0, Te.jsx)("div", {
                    ref: ye,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Te.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Me(null)
                  },
                  children: "\xd7"
                })]
              }), Ne && (0, Te.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Te.jsx)(rY.d, {
                  text: le((0, Qe.e)(se, (0, Qe.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: rY.h
                  }),
                  glyph: (0, Qe.i)("menuBack")
                })
              })]
            })]
          }), te.map((ee => (0, Te.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Te.jsx)(rY.d, {
              text: le("controller:settingsSwapNotice", {
                action: le(CY.i[ee]),
                button: rY.h
              }),
              glyph: (0, Qe.i)(ee)
            })
          }, ee))), Ne && (0, Te.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${CY.q}ms`
            }
          })]
        })
      },
      Qt = [],
      xt = ee => {
        let {
          layoutSetting: Pe
        } = ee;
        const {
          t: Ne
        } = (0, qe.D)(), Me = (0, Re.n)();
        (0, Le.D)();
        const ye = (0, Ue.useRef)(null),
          [Ye, te] = (0, Ue.useState)(null),
          le = (0, Ue.useCallback)(((ee, Pe) => {
            const Ne = (0, Re.g)().bindings;
            (0, Qe.y)(ee, Pe);
            const Me = (0, Qe.r)(Ne, ee);
            te(Me.length > 0 ? {
              action: ee,
              swapped: Me
            } : null)
          }), []),
          [se, he] = ((ee, Pe) => {
            const [Ne, Me] = (0, Ue.useState)(null), qe = (0, Ue.useMemo)((() => Ne ? () => {
              const qe = (0, Qe.i)("menuBack"),
                ye = new CY.c(qe, (0, Qe.i)("menuConfirm"), (ee => (0, Qe.e)(Ne, ee)));
              return {
                onFrame: (Me, Ye) => {
                  var te;
                  const le = Me.frame.timestampMs,
                    se = ye.update({
                      ...Me,
                      isDown: ee => (0, me.F)(Me.frame.values, ee)
                    }, le);
                  null === (te = ee.current) || void 0 === te || te.style.setProperty("width", 100 * ye.getBindHoldProgress(le) + "%"), se && ("bind" === se.kind ? (xe.e.consumeButton(se.button), Pe(Ne, se.button)) : xe.e.consumeButton(qe), Ye())
                },
                onEnd: () => {
                  Me(null)
                },
                timeoutMs: CY.q
              }
            } : null), [Ne, ee, Pe]);
            return lt(qe), [Ne, Me]
          })(ye, le),
          ue = ee => {
            ee && te(null), he(ee)
          };
        (0, Ue.useEffect)((() => {
          if (!Ye) return;
          const ee = window.setTimeout((() => {
            te(null)
          }), CY.sb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Ye]);
        const He = !Me.swapSticks && 0 === Object.keys(Me.bindings).length;
        return (0, Te.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Te.jsx)("div", {
            className: "SliderText",
            children: Ne("controller:settingsRemap")
          }), (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Ne("controller:settingsRemapHint")
          }), (0, Te.jsx)(WY.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: He,
            onClick: () => {
              ue(null), te(null), (0, Qe.B)()
            },
            children: Ne("controller:settingsResetAll")
          }), Pe, CY.ib.map(((ee, Pe) => (0, Te.jsx)(Yt.b, {
            title: Ne(ee.titleKey),
            defaultOpen: 0 === Pe,
            children: ee.rows.map((ee => (0, Te.jsx)(st, {
              row: ee,
              capturing: "action" === ee.kind && ee.action === se,
              onCapture: ue,
              holdFillRef: ye,
              onRebind: le,
              swapped: "action" === ee.kind && (null === Ye || void 0 === Ye ? void 0 : Ye.action) === ee.action ? Ye.swapped : Qt
            }, "action" === ee.kind ? ee.action : ee.labelKey)))
          }, ee.titleKey)))]
        })
      },
      Rt = ee => {
        let {
          deadzone: Pe,
          dotRef: Ne,
          labelKey: Me
        } = ee;
        const {
          t: ye
        } = (0, qe.D)();
        return (0, Te.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Te.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Te.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Pe + "%",
                height: 100 * Pe + "%"
              }
            }), (0, Te.jsx)("div", {
              ref: Ne,
              className: "ControllerTesterDot"
            })]
          }), (0, Te.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: ye(Me)
          })]
        })
      },
      Lt = (ee, Pe, Ne, Me) => {
        var qe;
        ee && (ee.style.left = 50 + 50 * Math.max(-1, Math.min(1, Pe.x)) + "%", ee.style.top = 50 + 50 * Math.max(-1, Math.min(1, Pe.y)) + "%", null === (qe = ee.parentElement) || void 0 === qe || qe.classList.toggle("Active", Me || Math.hypot(Pe.x, Pe.y) > Ne))
      },
      mt = ee => {
        const Pe = {
            deadzone: ee.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Ne = {
            deadzone: ee.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ee.swapSticks ? {
          left: Ne,
          right: Pe
        } : {
          left: Pe,
          right: Ne
        }
      },
      ht = () => {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (() => {
          const [ee, Pe] = (0, Ue.useState)((() => Ye.i.getActivePad()));
          return (0, Lq.i)(Ye.e, (() => {
            Pe(Ye.i.getActivePad())
          })), ee
        })(), Ne = mt((0, Re.n)()), Me = (0, Ue.useRef)(null), ye = (0, Ue.useRef)(null), te = (0, Ue.useRef)([]), le = (0, Ue.useRef)(null), se = (0, Ue.useRef)(null), [Le, he] = (ee => {
          const [Pe, Ne] = (0, Ue.useState)(!1), Me = (0, Ue.useMemo)((() => Pe ? () => {
            const Pe = (0, Qe.i)("menuBack"),
              Me = new CY.f;
            return {
              onFrame: (Ne, qe) => {
                var ye;
                const Ye = Me.update({
                  pressed: Ne.wasPressed(Pe),
                  held: Ne.isHeld(Pe)
                }, Ne.frame.timestampMs);
                null === (ye = ee.current) || void 0 === ye || ye.style.setProperty("width", 100 * Ye + "%"), Ye >= 1 && (xe.e.consumeButton(Pe), qe())
              },
              onEnd: () => {
                Ne(!1)
              }
            }
          } : null), [Pe, ee]);
          return lt(Me), [Pe, Ne]
        })(ye);
        (0, Ue.useEffect)((() => {
          const ee = ee => {
            for (const Ne of me.Y) {
              const Pe = (0, me.i)(Ne),
                Me = te.current[Pe];
              if (!Me) continue;
              const qe = ee.values[Pe];
              Me.classList.toggle("Pressed", qe >= me.v), (0, me.I)(Pe) && Me.style.setProperty("--trigger-fill", `${Math.round(100*qe)}%`)
            }
            const Pe = mt((0, Re.g)());
            Lt(le.current, ee.leftStick, Pe.left.deadzone, ee.values[(0, me.i)("LS")] >= me.v), Lt(se.current, ee.rightStick, Pe.right.deadzone, ee.values[(0, me.i)("RS")] >= me.v)
          };
          return Pe || ee((0, me.u)()), Ye.i.onFrame(ee)
        }), [Pe]), (0, Ue.useEffect)((() => {
          Pe || he(!1)
        }), [Pe, he]), (0, Ue.useEffect)((() => {
          var ee;
          Le && (null === (ee = Me.current) || void 0 === ee || ee.scrollIntoView({
            block: "nearest"
          }))
        }), [Le]);
        const ue = CY.db.find((ee => ee.value === (null === Pe || void 0 === Pe ? void 0 : Pe.family)));
        return (0, Te.jsxs)("div", {
          ref: Me,
          className: Ee()("SettingBox ControllerTester", {
            Testing: Le
          }),
          children: [(0, Te.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Te.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Pe && (0, Te.jsx)("div", {
                children: ee("controller:settingsTesterFamily", {
                  family: ue ? ee(ue.labelKey) : Pe.family
                })
              }), Pe && (0, Te.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Pe.id
              }), !Pe && (0, Te.jsx)("div", {
                children: ee("controller:settingsTesterNoPad")
              })]
            }), (Pe || Le) && (0, Te.jsx)(WY.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                he(!Le)
              },
              children: ee(Le ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Pe && !Le && (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsTesterHint")
          }), Le && (0, Te.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Te.jsx)(rY.d, {
              text: ee("controller:settingsTesterTesting", {
                button: rY.h
              }),
              glyph: (0, Qe.i)("menuBack")
            }), (0, Te.jsx)("div", {
              ref: ye,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Te.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Te.jsx)(Rt, {
              deadzone: Ne.left.deadzone,
              dotRef: le,
              labelKey: Ne.left.labelKey
            }), (0, Te.jsx)("div", {
              className: "ControllerTesterButtons",
              children: me.Y.map((ee => {
                const Ne = (0, me.i)(ee);
                return (0, Te.jsx)(Sy.e, {
                  level: 2,
                  ref: ee => {
                    te.current[Ne] = ee
                  },
                  className: (0, me.I)(Ne) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Te.jsx)(dq, {
                    glyph: ee,
                    family: null === Pe || void 0 === Pe ? void 0 : Pe.family
                  })
                }, ee)
              }))
            }), (0, Te.jsx)(Rt, {
              deadzone: Ne.right.deadzone,
              dotRef: se,
              labelKey: Ne.right.labelKey
            })]
          })]
        })
      },
      ut = (0, Ue.memo)((function() {
        const {
          t: ee
        } = (0, qe.D)(), Pe = (0, Re.n)(), [Ne, Me] = (0, Ue.useState)(!1);
        return (0, Ue.useEffect)((() => {
          if (!Ne) return;
          const ee = window.setTimeout((() => {
            Me(!1)
          }), CY.sb);
          return () => {
            window.clearTimeout(ee)
          }
        }), [Ne]), (0, Te.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Te.jsx)(fY, {
            text: ee("controller:settingsLook")
          }), (0, Te.jsx)(iY, {
            settingKey: "lookSensitivityX",
            label: ee("controller:settingsLookSensitivityX"),
            range: CY.lb,
            format: CY.L
          }), (0, Te.jsx)(iY, {
            settingKey: "lookSensitivityY",
            label: ee("controller:settingsLookSensitivityY"),
            range: CY.lb,
            format: CY.L
          }), (0, Te.jsx)(iY, {
            settingKey: "aimLookSensitivity",
            label: ee("controller:settingsAimLookSensitivity"),
            range: CY.j,
            format: CY.L
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsLookCurve"),
            hint: ee("controller:settingsLookCurveHint"),
            options: CY.Z,
            value: Pe.lookCurve,
            onChange: ee => {
              (0, Re.l)({
                lookCurve: ee
              })
            }
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsInvertLookX"),
            checked: Pe.invertLookX,
            onClick: ee => {
              (0, Re.l)({
                invertLookX: ee
              })
            }
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsInvertLookY"),
            checked: Pe.invertLookY,
            onClick: ee => {
              (0, Re.l)({
                invertLookY: ee
              })
            }
          }), (0, Te.jsx)(iY, {
            settingKey: "lookDeadzone",
            label: ee("controller:settingsLookDeadzone"),
            range: CY.z,
            format: CY.E
          }), (0, Te.jsx)(Mt, {}), (0, Te.jsx)(fY, {
            text: ee("controller:settingsMovement")
          }), (0, Te.jsx)(iY, {
            settingKey: "moveDeadzone",
            label: ee("controller:settingsMoveDeadzone"),
            range: CY.z,
            format: CY.E
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsAutoSprint"),
            checked: Pe.autoSprint,
            onClick: ee => {
              (0, Re.l)({
                autoSprint: ee
              })
            },
            circleInfoText: ee("controller:settingsAutoSprintInfo")
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsSneak"),
            options: CY.ob,
            value: Pe.sneakMode,
            onChange: ee => {
              (0, Re.l)({
                sneakMode: ee
              })
            }
          }), (0, Te.jsx)(fY, {
            text: ee("controller:settingsButtons")
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsPromptFamily"),
            options: CY.db,
            value: Pe.promptFamily,
            onChange: ee => {
              (0, Re.l)({
                promptFamily: ee
              })
            }
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsHideButtonHints"),
            checked: Pe.hideButtonHints,
            onClick: ee => {
              (0, Re.l)({
                hideButtonHints: ee
              })
            }
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsVibration"),
            checked: Pe.vibration,
            onClick: ee => {
              (0, Re.l)({
                vibration: ee
              }), ee && Mq("preview")
            }
          }), (0, Te.jsx)(iY, {
            settingKey: "cursorSpeed",
            label: ee("controller:settingsCursorSpeed"),
            range: CY.x,
            format: CY.L
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsCursorMagnetism"),
            checked: Pe.cursorMagnetism,
            onClick: ee => {
              (0, Re.l)({
                cursorMagnetism: ee
              })
            }
          }), (0, Te.jsx)(GY.d, {
            label: ee("controller:settingsMenuBackToCategories"),
            checked: Pe.menuBackToCategories,
            onClick: ee => {
              (0, Re.l)({
                menuBackToCategories: ee
              })
            }
          }), (0, Te.jsx)(xt, {
            layoutSetting: (0, Te.jsxs)(Te.Fragment, {
              children: [Qe.f.map((Ne => (0, Te.jsx)(GY.d, {
                label: ee(CY.V[Ne]),
                checked: (0, Qe.v)(Ne, Pe),
                onClick: ee => {
                  Me(!(0, Qe.H)(Ne, ee))
                }
              }, Ne))), Ne && (0, Te.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ee("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Te.jsx)(yt, {}), (0, Te.jsx)(fY, {
            text: ee("controller:settingsAlternatives")
          }), (0, Te.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ee("controller:settingsAlternativesHint")
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsMenuNavigation"),
            hint: ee("controller:settingsMenuNavigationHint"),
            options: CY.bb,
            value: Pe.menuNavigation,
            onChange: ee => {
              (0, Re.l)({
                menuNavigation: ee
              })
            }
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsInventoryNavigation"),
            hint: ee("controller:settingsInventoryNavigationHint"),
            options: CY.S,
            value: Pe.inventoryNavigation,
            onChange: ee => {
              (0, Re.l)({
                inventoryNavigation: ee
              })
            }
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsQuickChat"),
            hint: ee("controller:settingsQuickChatHint"),
            options: CY.eb,
            value: Pe.quickChat,
            onChange: ee => {
              (0, Re.l)({
                quickChat: ee
              })
            }
          }), (0, Te.jsx)(IY, {
            label: ee("controller:settingsLeaderboardButton"),
            hint: ee("controller:settingsLeaderboardButtonHint"),
            options: CY.Y,
            value: Pe.leaderboardButton,
            onChange: ee => {
              (0, Re.l)({
                leaderboardButton: ee
              })
            }
          }), (0, Te.jsx)(fY, {
            text: ee("controller:settingsTester")
          }), (0, Te.jsx)(ht, {})]
        })
      }));
    (0, qe.d)(Me);
    for (const Ft of (0, ye.k)()) Ft.connected ? Ye.i.handleConnectionEvent(Ft) : Ye.i.handleDisconnectionEvent(Ft);
    const Ht = () => null !== Ye.i.getActivePad(),
      Xt = () => qN.getState(),
      dt = () => qN.isSteppingSlots(),
      Vt = (ee, Pe) => {
        const Ne = OM.getFocused();
        OM.isActive() && Ne && ee.contains(Ne) && OM.setFocus(Pe, {
          scroll: !1
        })
      }
  },
  12117: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      g: () => se
    });
    var Me = Ne(1935),
      qe = Ne(1930);
    const ye = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Ye = "28de",
      te = new Set(["1205"]),
      le = (ee, Pe) => {
        const Ne = (0, Me.c)(ee);
        if ((null === Ne || void 0 === Ne ? void 0 : Ne.vendor) === Ye) return te.has(Ne.product) ? "steamdeck" : "xbox";
        if (Ne && ye[Ne.vendor]) return ye[Ne.vendor];
        if ((0, qe.e)(ee)) return "nintendo";
        const le = `${ee} ${null!==Pe&&void 0!==Pe?Pe:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(le) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(le) ? "nintendo" : /steam deck/.test(le) ? "steamdeck" : "xbox"
      },
      se = ee => {
        var Pe;
        return (null === (Pe = (0, Me.c)(ee)) || void 0 === Pe ? void 0 : Pe.vendor) === Ye
      }
  },
  12174: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      h: () => te
    });
    var Me = Ne(12110);
    const qe = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      ye = new Set(["capture", "gameplay"]),
      Ye = ["Up", "Down", "Left", "Right"],
      te = ee => Ye.includes(ee),
      le = .25;
    const se = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Me.U).fill(!1), this.previousHeld = new Array(Me.U).fill(!1), this.consumedButtons = new Array(Me.U).fill(!1), this.suppressedReleases = new Array(Me.U).fill(!1), this.wakeOwned = new Array(Me.U).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Me.u)()
      }
      register(ee) {
        return this.consumers.has(ee.name) && console.warn(`Controller consumer "${ee.name}" registered twice; the newer one replaces it.`), this.consumers.set(ee.name, ee), () => {
          var Pe;
          this.consumers.get(ee.name) === ee && (this.activeName === ee.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Pe = this.peek) || void 0 === Pe ? void 0 : Pe.over) === ee.name && (this.peek = null), this.consumers.delete(ee.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ee) {
        return this.held[(0, Me.i)(ee)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Me.U).fill(!1), this.previousHeld = new Array(Me.U).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Me.u)()
      }
      dispatch(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ee, this.previousHeld = this.held, this.held = (0, Me.q)(ee.values, this.previousHeld);
        for (let ye = 0; ye < Me.U; ye++) this.suppressedReleases[ye] = !this.held[ye] && this.consumedButtons[ye], this.held[ye] || (this.consumedButtons[ye] = !1), this.wakeOwned[ye] && (this.held[ye] ? (this.consumedButtons[ye] = !0, this.wakeOwned[ye] = !1) : ee.values[ye] < Me.S && (this.wakeOwned[ye] = !1));
        Math.hypot(ee.leftStick.x, ee.leftStick.y) < le && (this.leftStickConsumed = !1), Math.hypot(ee.rightStick.x, ee.rightStick.y) < le && (this.rightStickConsumed = !1);
        const qe = this.pickActive();
        if ((null === qe || void 0 === qe ? void 0 : qe.name) !== this.activeName) {
          var Ye, te, se, Qe, xe, Re;
          const ee = this.activeName,
            Pe = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Ne = null !== (Ye = null === qe || void 0 === qe || null === (te = qe.peek) || void 0 === te ? void 0 : te.call(qe)) && void 0 !== Ye ? Ye : null,
            ye = null === ee && !!Ne && !(null === (se = this.consumers.get(Ne.over)) || void 0 === se || !se.onPeekFrame),
            le = Ne && (Ne.over === ee || ye) ? Ne : null,
            Le = null !== this.peek && this.peek.over === (null === qe || void 0 === qe ? void 0 : qe.name) ? this.peek : null;
          this.deactivateCurrent(null !== le, null !== Le), this.activeName = null !== (Qe = null === qe || void 0 === qe ? void 0 : qe.name) && void 0 !== Qe ? Qe : null, null === ee || this.handOffPending || this.consumeAllHeld();
          const me = null === (xe = null !== le && void 0 !== le ? le : Le) || void 0 === xe ? void 0 : xe.stick;
          "left" === me && Pe.left ? this.leftStickConsumed = !1 : "right" === me && Pe.right && (this.rightStickConsumed = !1), this.peek = le, qe || null === ee ? qe && (null === (Re = this.idleResume) || void 0 === Re ? void 0 : Re.name) === qe.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ee,
            left: Pe.left && this.leftStickConsumed,
            right: Pe.right && this.rightStickConsumed
          }, qe && (this.idleResume = null);
          for (let qe = 0; qe < Me.U; qe++) this.previousHeld[qe] && !this.held[qe] && (this.suppressedReleases[qe] = !0)
        }
        var Le, me;
        (this.handOffPending = !1, qe) && (Ne && !ye.has(qe.name) && this.consumeWakePress(qe), qe.onFrame(this.buildInput(ee, Pe, Ne)), this.peek && (null === (Le = this.consumers.get(this.peek.over)) || void 0 === Le || null === (me = Le.onPeekFrame) || void 0 === me || me.call(Le, this.buildInput(ee, Pe, !1, this.peek.stick))))
      }
      consumeWakePress(ee) {
        for (let qe = 0; qe < Me.U; qe++) {
          var Pe, Ne;
          const ye = Me.Y[qe];
          (null !== (Pe = null === (Ne = ee.wakePressActs) || void 0 === Ne ? void 0 : Ne.call(ee, ye)) && void 0 !== Pe ? Pe : Ye.includes(ye)) || (this.held[qe] ? this.consumedButtons[qe] = !0 : this.lastFrame.values[qe] >= Me.O && (this.wakeOwned[qe] = !0))
        }
      }
      pickActive() {
        for (const ee of qe) {
          const Pe = this.consumers.get(ee);
          if (Pe && Pe.isActive()) return Pe
        }
        return null
      }
      deactivateCurrent() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ne, Me, qe, ye;
        this.activeName && (null === (Ne = this.consumers.get(this.activeName)) || void 0 === Ne || null === (Me = Ne.onDeactivate) || void 0 === Me || Me.call(Ne, ee));
        this.peek && !Pe && (null === (qe = this.consumers.get(this.peek.over)) || void 0 === qe || null === (ye = qe.onDeactivate) || void 0 === ye || ye.call(qe, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let qe = 0; qe < Me.U; qe++) this.held[qe] && (this.consumedButtons[qe] = !0);
        const {
          leftStick: Pe,
          rightStick: Ne
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ee && (this.leftStickConsumed || Math.hypot(Pe.x, Pe.y) >= le), this.rightStickConsumed = "right" !== ee && (this.rightStickConsumed || Math.hypot(Ne.x, Ne.y) >= le)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ee) {
        const Pe = (0, Me.i)(ee);
        this.held[Pe] && (this.consumedButtons[Pe] = !0)
      }
      buildInput(ee, Pe, Ne, qe) {
        const ye = this.held,
          Ye = this.previousHeld,
          te = qe ? new Array(Me.U).fill(!0) : [...this.consumedButtons],
          le = qe ? te : [...this.suppressedReleases],
          se = !this.leftStickConsumed && (!qe || "left" === qe),
          Qe = !this.rightStickConsumed && (!qe || "right" === qe);
        return {
          frame: ee,
          dtMs: Pe,
          isHeld: ee => {
            const Pe = (0, Me.i)(ee);
            return ye[Pe] && !te[Pe]
          },
          wasPressed: ee => {
            const Pe = (0, Me.i)(ee);
            return ye[Pe] && !Ye[Pe] && !te[Pe]
          },
          wasReleased: ee => {
            const Pe = (0, Me.i)(ee);
            return !ye[Pe] && Ye[Pe] && !le[Pe]
          },
          value: Pe => {
            const Ne = (0, Me.i)(Pe);
            return te[Ne] ? 0 : ee.values[Ne]
          },
          leftStick: se ? ee.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Qe ? ee.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Ne
        }
      }
    }
  },
  12157: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re.h,
      f: () => Re.j,
      g: () => We,
      j: () => ke,
      l: () => De,
      n: () => Je
    });
    var Me = Ne(64),
      qe = Ne(1084),
      ye = Ne(29),
      Ye = Ne(1966),
      te = Ne(37),
      le = Ne(12163),
      se = Ne(12110),
      Qe = Ne(12148),
      xe = Ne(12108),
      Re = Ne(2638),
      Le = Ne(12165);
    const me = {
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
      he = "controllerSettings",
      ue = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      He = ["auto", ...le.d],
      Xe = ee => Pe => "number" === typeof Pe && Number.isFinite(Pe) ? (0, Le.u)(Pe, ee) : void 0,
      de = ee => "boolean" === typeof ee ? ee : void 0,
      Ve = ee => Pe => (0, qe.k)(ee, Pe) ? Pe : void 0,
      Fe = {
        lookSensitivityX: Xe(Le.lb),
        lookSensitivityY: Xe(Le.lb),
        aimLookSensitivity: Xe(Le.j),
        invertLookX: de,
        invertLookY: de,
        lookCurve: Ve(se.L),
        lookDeadzone: Xe(Le.z),
        moveDeadzone: Xe(Le.z),
        swapSticks: de,
        autoSprint: de,
        sneakMode: Ve(["toggle", "hold"]),
        tapHoldTime: Ve(["short", "medium", "long"]),
        attackMode: Ve(["hold", "toggle"]),
        promptFamily: Ve(He),
        hideButtonHints: de,
        vibration: de,
        cursorSpeed: Xe(Le.x),
        cursorMagnetism: de,
        buttonRepeat: Ve(se.m),
        largePointer: de,
        menuBackToCategories: de,
        swapConfirmBack: de,
        menuNavigation: Ve(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Ve(["hybrid", "slot", "cursor"]),
        quickChat: Ve(["wheel", "off"]),
        leaderboardButton: Ve(["shop", "leaderboard"]),
        gyroAiming: de,
        gyroSensitivity: Xe(Le.Q),
        gyroActivation: Ve(["always", "aiming", "button"]),
        gyroButton: Ve(se.Y),
        emoteButton: Ve(["tapHold", "wheel"])
      },
      Se = [{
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
      Ze = ee => {
        const Pe = {};
        if ("object" !== typeof ee || null === ee) return Pe;
        for (const [Ne, Me] of Object.entries(ee)) Object.prototype.hasOwnProperty.call(Qe.h, Ne) && (0, qe.k)(se.Y, Me) && (Pe[Ne] = Me);
        return Pe
      },
      je = ee => {
        const Pe = {};
        for (const Ne of Object.keys(me))("bindings" === Ne ? Object.keys(ee.bindings).length > 0 : ee[Ne] !== me[Ne]) && (Pe[Ne] = ee[Ne]);
        0 !== Object.keys(Pe).length ? te.k.setItem(he, Pe) : te.k.removeItem(he)
      };
    let Ke = (() => {
        const ee = te.k.getItem(he),
          Pe = (ee => {
            const Pe = "object" === typeof ee && null !== ee ? ee : {},
              Ne = {
                ...me,
                bindings: Ze(Pe.bindings)
              };
            for (const qe of Object.keys(Fe)) {
              const ee = Fe[qe](Pe[qe]);
              void 0 !== ee && (Ne[qe] = ee)
            }
            const Me = Object.keys(Pe).filter((ee => !!Object.prototype.hasOwnProperty.call(me, ee) && ("bindings" === ee ? "object" !== typeof Pe.bindings || null === Pe.bindings || Object.keys(Pe.bindings).length !== Object.keys(Ne.bindings).length : Ne[ee] !== Pe[ee])));
            return Me.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Me.join(", ")}`), Ne
          })(ee);
        return null !== ee && void 0 !== ee && je(Pe), Pe
      })(),
      ze = {
        ...Ke,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ee = {},
            Pe = new URLSearchParams(window.location.search);
          for (const {
              param: Ne,
              key: Me
            }
            of Se) {
            const qe = Fe[Me](Pe.get(Ne));
            void 0 !== qe && (ee[Me] = qe)
          }
          return ee
        })()
      };
    const We = () => ze,
      ke = () => {
        var ee, Pe;
        const Ne = We().promptFamily;
        return "auto" !== Ne ? Ne : null !== (ee = null === (Pe = xe.i.getActivePad()) || void 0 === Pe ? void 0 : Pe.family) && void 0 !== ee ? ee : "xbox"
      },
      De = ee => {
        const Pe = ze;
        Ke = {
          ...Ke,
          ...ee
        }, je(Ke), ze = {
          ...ze,
          ...ee
        }, (ee => {
          ye.l.Dx(Re.j, ze), ue.some((Pe => ee[Pe] !== ze[Pe])) && ye.l.Dx(Re.h, ze)
        })(Pe)
      },
      Je = () => {
        const [ee, Pe] = (0, Me.useState)(ze);
        return (0, Ye.i)(Re.j, Pe), ee
      }
  },
  12615: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    const Me = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      qe = ee => Me.has(ee)
  },
  12108: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe.d,
      i: () => he
    });
    var Me = Ne(12110),
      qe = Ne(12117),
      ye = Ne(12121),
      Ye = Ne(12130),
      te = Ne(1913),
      le = Ne(1949),
      se = Ne(1930),
      Qe = Ne(12135),
      xe = Ne(2638);
    const Re = ye.g.max,
      Le = ee => {
        const Pe = new Array(Me.U).fill(0);
        for (let Ne = 0; Ne < Me.U && Ne < ee.buttons.length; Ne++) {
          const qe = ee.buttons[Ne];
          Pe[Ne] = qe.pressed && !(0, Me.I)(Ne) ? Math.max(qe.value, Me.v) : qe.value
        }
        return Pe
      },
      me = (ee, Pe) => {
        var Ne, Me;
        return {
          x: null !== (Ne = ee.axes[Pe]) && void 0 !== Ne ? Ne : 0,
          y: null !== (Me = ee.axes[Pe + 1]) && void 0 !== Me ? Me : 0
        }
      };
    const he = new class {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ye.e;
        this.readGamepads = ee, this.requireTrustedPads = Pe, this.nativeReader = Ne, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, te.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ee => {
          ee.isTrusted && this.trustedIndices.add(ee.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ee => {
          this.trustedIndices.delete(ee.gamepad.index)
        }, this.tR = ee => {
          if (this.rafId = 0, !this.running) return;
          const Pe = 0 === this.lastTimestampMs ? 16 : Math.min(100, ee - this.lastTimestampMs);
          this.lastTimestampMs = ee;
          try {
            this.poll(ee, Pe)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.tR))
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
      onFrame(ee) {
        return this.frameListeners.add(ee), () => {
          this.frameListeners.delete(ee)
        }
      }
      onActivePadChanged(ee) {
        return this.connectionListeners.add(ee), () => {
          this.connectionListeners.delete(ee)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ee) {
        return this.connectedListeners.add(ee), () => {
          this.connectedListeners.delete(ee)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ee = this.readPads()[this.activeInfo.index],
          Pe = ee ? this.readPad(ee) : null;
        return Pe && Pe.id === this.activeInfo.id ? ee : null
      }
      poll(ee, Pe) {
        var Ne, qe;
        const Ye = this.readPads();
        let te = null,
          le = !1;
        const se = [],
          Qe = Math.max(Ye.length, this.slots.length);
        for (let de = 0; de < Qe; de++) {
          var xe;
          const Pe = de < Ye.length ? Ye[de] : null,
            Ne = Pe ? this.readPad(Pe) : null;
          if (!Ne || !Ne.connected || !this.isUsable(Ne)) {
            this.slots[de] = null;
            continue
          }
          let qe = this.slots[de];
          qe && qe.id === Ne.id || (qe = {
            id: Ne.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new ye.e,
            rightRest: new ye.e
          }, this.slots[de] = qe);
          const Qe = me(Ne, 0),
            he = me(Ne, 2),
            ue = "standard" === Ne.mapping ? 0 : ye.j,
            He = null === qe.lastPollMs ? 0 : Math.min(Math.max(0, ee - qe.lastPollMs), ye.i);
          qe.lastPollMs = ee, qe.leftInBandMs = Math.hypot(Qe.x, Qe.y) < Re ? null === qe.leftInBandMs ? 0 : qe.leftInBandMs + He : null, qe.rightInBandMs = Math.hypot(he.x, he.y) < Re ? null === qe.rightInBandMs ? 0 : qe.rightInBandMs + He : null, !qe.leftSettled && null !== qe.leftInBandMs && qe.leftInBandMs >= ue && (qe.leftSettled = !0), !qe.rightSettled && null !== qe.rightInBandMs && qe.rightInBandMs >= ue && (qe.rightSettled = !0), qe.leftRest.observe(Qe, ee), qe.rightRest.observe(he, ee);
          const Xe = Le(Ne),
            Ve = (0, Me.q)(Xe, qe.held),
            Fe = qe.held,
            Se = Ve.map(((ee, Pe) => ee && !Fe[Pe]));
          qe.held = Ve;
          const Ze = {
            pad: Ne,
            slot: qe,
            values: Xe
          };
          de === (null === (xe = this.activeInfo) || void 0 === xe ? void 0 : xe.index) && Ne.id === this.activeInfo.id ? (te = Ze, le = Se.includes(!0)) : Se.includes(!0) && se.push({
            polled: Ze,
            rose: Se
          })
        }
        const he = this.slots.some((ee => null !== ee));
        if (he !== this.anyPadConnected) {
          this.anyPadConnected = he;
          for (const ee of this.connectedListeners) ee()
        }
        const ue = null !== (Ne = null === (qe = te) || void 0 === qe ? void 0 : qe.slot.held) && void 0 !== Ne ? Ne : [],
          He = le ? void 0 : se.find((ee => {
            let {
              rose: Pe
            } = ee;
            return Pe.some(((ee, Pe) => ee && !ue[Pe]))
          }));
        if (He ? (te = He.polled, this.setActive(He.polled.pad)) : this.activeInfo && !te && this.setActive(null), !te || !this.activeInfo) return;
        const Xe = ((ee, Pe) => {
          let {
            pad: Ne,
            slot: qe,
            values: ye
          } = ee;
          const Ye = (0, Me.u)(Pe);
          return Ye.values = ye, qe.leftSettled && (Ye.leftStick = qe.leftRest.apply(me(Ne, 0))), qe.rightSettled && (Ye.rightStick = qe.rightRest.apply(me(Ne, 2))), Ye
        })(te, ee);
        for (const Me of this.frameListeners) Me(Xe, Pe, this.activeInfo)
      }
      readPad(ee) {
        const Pe = this.readSnapshot(ee);
        return Pe && (0, se.i)(Pe) ? (0, Qe.b)(Pe) : Pe
      }
      readSnapshot(ee) {
        if (this.nativeReader) try {
          return this.nativeReader(ee)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Ye.m)(ee)
      }
      isUsable(ee) {
        if ((0, te.k)(ee.id)) return !1;
        const Pe = !this.requireTrustedPads || this.trustedIndices.has(ee.index);
        return (0, te.b)(ee, this.androidChromium) ? Pe : (this.warnedNonStandardIds.has(ee.id) || (this.warnedNonStandardIds.add(ee.id), console.warn(`Controller "${ee.id}" has no standard button mapping, so it is ignored.`)), Pe && (0, le.e)(ee), !1)
      }
      setActive(ee) {
        this.activeInfo = ee ? {
          index: ee.index,
          id: ee.id,
          family: (0, qe.c)(ee.id, ee.vendorName)
        } : null;
        for (const Pe of this.connectionListeners) Pe(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ee) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ee)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.tR))
      }
    }(Ye.i, !0);
    he.listenForConnections()
  },
  12627: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = {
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
  12749: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => te
    });
    var Me = Ne(29),
      qe = Ne(12743);
    let ye = !1;
    const Ye = () => ye,
      te = ee => {
        ee !== ye && (ye = ee, Me.l.Dx(qe.n, ye))
      }
  },
  12747: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => le
    });
    var Me = Ne(29),
      qe = Ne(12743);
    let ye = null,
      Ye = 0;
    const te = () => ye,
      le = ee => {
        null === ee && null === ye || (ye = null === ee ? null : {
          id: ++Ye,
          holdMs: ee
        }, Me.l.Dx(qe.r, ye))
      }
  },
  12758: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => te
    });
    var Me = Ne(29),
      qe = Ne(12743);
    let ye = !1;
    const Ye = () => ye,
      te = ee => {
        ee !== ye && (ye = ee, Me.l.Dx(qe.u, ye))
      }
  },
  12845: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => te
    });
    var Me = Ne(29),
      qe = Ne(12743);
    let ye = !1;
    const Ye = () => ye,
      te = ee => {
        ee !== ye && (ye = ee, Me.l.Dx(qe.y, ye))
      }
  },
  12677: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    class Me {
      constructor() {
        this.downAtMs = null
      }
      update(ee, Pe, Ne, Me) {
        if (ee) return this.downAtMs = Ne, null;
        if (null === this.downAtMs) return null;
        const qe = Ne - this.downAtMs >= Me;
        return Pe ? qe ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, qe ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12192: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      g: () => Re,
      k: () => te,
      o: () => de,
      p: () => Xe
    });
    var Me = Ne(37),
      qe = Ne(12163),
      ye = Ne(12110);
    const Ye = (() => {
        try {
          return Ne(12200)
        } catch {
          return null
        }
      })(),
      te = [...ye.Y, "LeftStick", "RightStick"],
      le = new Map,
      se = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Qe = (new Set(Object.values(se)), {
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
      xe = (ee, Pe) => {
        var Ne, Me;
        return null !== (Ne = null === (Me = Qe[se[ee]]) || void 0 === Me ? void 0 : Me[Pe]) && void 0 !== Ne ? Ne : 1
      },
      Re = (ee, Pe) => {
        const Ne = `./${se[ee]}/${Pe}.svg`;
        let Me = le.get(Ne);
        return void 0 === Me && (Me = Ye ? Ye(Ne) : "", le.set(Ne, Me)), Me
      },
      Le = new Set,
      me = [],
      he = ee => {
        if (!Le.has(ee)) {
          Le.add(ee);
          for (const Pe of te) {
            const Ne = Re(ee, Pe);
            if (Ne) {
              const ee = new Image;
              ee.crossOrigin = "anonymous", ee.src = Ne, me.push(ee)
            }
          }
        }
      },
      ue = "controllerGlyphFamily";
    let He = null;
    const Xe = ee => {
        ee !== He && (He = ee, Me.k.setItem(ue, ee), he(ee))
      },
      de = () => {
        const ee = Me.k.getItem(ue);
        (0, qe.e)(ee) && ee !== He && (He = ee, he(ee))
      }
  },
  12857: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ee,
      f: () => Te
    });
    var Me = Ne(64),
      qe = Ne(29),
      ye = Ne(1966),
      Ye = Ne(12141),
      te = Ne(12108),
      le = Ne(12174),
      se = Ne(12157);
    const Qe = {
        x: 0,
        y: 0,
        z: 0
      },
      xe = Math.PI / 180,
      Re = ee => Math.hypot(ee.x, ee.y, ee.z),
      Le = (ee, Pe) => ({
        x: ee.x * Pe,
        y: ee.y * Pe,
        z: ee.z * Pe
      }),
      me = (ee, Pe) => ({
        x: ee.x + Pe.x,
        y: ee.y + Pe.y,
        z: ee.z + Pe.z
      }),
      he = (ee, Pe) => ({
        x: ee.x - Pe.x,
        y: ee.y - Pe.y,
        z: ee.z - Pe.z
      }),
      ue = ee => {
        const Pe = Re(ee);
        return 0 === Pe ? Qe : Le(ee, 1 / Pe)
      },
      He = ee => ({
        min: {
          ...ee
        },
        max: {
          ...ee
        }
      }),
      Xe = (ee, Pe) => ({
        min: {
          x: Math.min(ee.min.x, Pe.x),
          y: Math.min(ee.min.y, Pe.y),
          z: Math.min(ee.min.z, Pe.z)
        },
        max: {
          x: Math.max(ee.max.x, Pe.x),
          y: Math.max(ee.max.y, Pe.y),
          z: Math.max(ee.max.z, Pe.z)
        }
      }),
      de = (ee, Pe) => ee.max.x - ee.min.x <= Pe && ee.max.y - ee.min.y <= Pe && ee.max.z - ee.min.z <= Pe;
    class Ve {
      constructor() {
        this.bias = Qe, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Qe, this.windowSec = 0
      }
      update(ee) {
        const Pe = this.gyroRange ? Xe(this.gyroRange, ee.gyro) : He(ee.gyro),
          Ne = ee.accel ? this.accelRange ? Xe(this.accelRange, ee.accel) : He(ee.accel) : null;
        if (!de(Pe, 1) || Ne && !de(Ne, .01)) return void this.restartWindow(ee);
        if (this.gyroRange = Pe, this.accelRange = Ne, this.sum = me(this.sum, Le(ee.gyro, ee.dtSec)), this.windowSec += ee.dtSec, this.windowSec < 1) return;
        const Me = Le(this.sum, 1 / this.windowSec);
        if (Re(Me) > 5) return;
        const qe = he(Me, this.bias);
        let ye = 0;
        !this.calibrated || this.windowSec >= 3 ? ye = 1 : Re(qe) <= 1 && (ye = Math.min(1, ee.dtSec / 1)), this.bias = me(this.bias, Le(qe, ye)), this.calibrated = this.calibrated || ye > 0
      }
      correct(ee) {
        return he(ee, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Qe, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Qe, this.windowSec = 0
      }
      restartWindow(ee) {
        this.gyroRange = He(ee.gyro), this.accelRange = ee.accel ? He(ee.accel) : null, this.sum = Qe, this.windowSec = 0
      }
    }
    class Fe {
      constructor() {
        this.down = null
      }
      update(ee, Pe, Ne) {
        const Me = ue(Le(Pe, -1));
        if (!this.down) return this.down = Me, Me;
        const qe = Le(ee, xe * Ne),
          ye = this.down,
          Ye = {
            x: ye.x - (qe.y * ye.z - qe.z * ye.y),
            y: ye.y - (qe.z * ye.x - qe.x * ye.z),
            z: ye.z - (qe.x * ye.y - qe.y * ye.x)
          },
          te = 0 === Re(Me) ? 0 : Math.min(1, Ne / .25);
        var le, se;
        return this.down = ue((se = te, me(le = Ye, Le(he(Me, le), se)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Se {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ee, Pe, Ne) {
        const Me = Math.hypot(ee, Pe),
          qe = Math.max(0, Math.min(1, (Me - 2) / 2)),
          ye = {
            yaw: ee * (1 - qe),
            pitch: Pe * (1 - qe),
            dtSec: Ne
          };
        for (this.entries.push(ye), this.windowSec += Ne; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Ye = 0,
          te = 0;
        for (const se of this.entries) Ye += se.yaw * se.dtSec, te += se.pitch * se.dtSec;
        const le = this.windowSec > 0 ? {
          yaw: Ye / this.windowSec,
          pitch: te / this.windowSec
        } : {
          yaw: ye.yaw,
          pitch: ye.pitch
        };
        return {
          yaw: ee * qe + le.yaw,
          pitch: Pe * qe + le.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Ze {
      constructor() {
        this.calibrator = new Ve, this.gravity = new Fe, this.smoother = new Se
      }
      process(ee, Pe, Ne) {
        const Me = Math.max(0, Math.min(.05, Pe));
        this.calibrator.update({
          ...ee,
          dtSec: Me
        });
        const qe = this.calibrator.correct(ee.gyro);
        let ye = qe.y;
        "player" === Ne && ee.accel && (ye = ((ee, Pe) => {
          const Ne = ee.y * Pe.y + ee.z * Pe.z;
          return -Math.sign(Ne) * Math.min(1.41 * Math.abs(Ne), Math.hypot(ee.y, ee.z))
        })(qe, this.gravity.update(qe, ee.accel, Me)));
        const Ye = this.smoother.apply(ye, qe.x, Me),
          te = ((ee, Pe) => {
            const Ne = Math.hypot(ee, Pe);
            if (Ne >= 1) return {
              yaw: ee,
              pitch: Pe
            };
            const Me = Ne / 1;
            return {
              yaw: ee * Me,
              pitch: Pe * Me
            }
          })(Ye.yaw, Ye.pitch);
        return {
          yawDeg: te.yaw * Me,
          pitchDeg: te.pitch * Me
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
    const je = (ee, Pe) => {
      var Ne, Me, qe;
      const ye = Pe * xe,
        Ye = null !== (Ne = ee.beta) && void 0 !== Ne ? Ne : 0,
        te = null !== (Me = ee.gamma) && void 0 !== Me ? Me : 0;
      return {
        x: Ye * Math.cos(ye) - te * Math.sin(ye),
        y: Ye * Math.sin(ye) + te * Math.cos(ye),
        z: null !== (qe = ee.alpha) && void 0 !== qe ? qe : 0
      }
    };
    var Ke = Ne(12860);
    class ze {
      constructor(ee, Pe, Ne) {
        this.hid = ee, this.sink = Pe, this.onControllersChanged = Ne, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ee => {
          this.openController(ee.device).catch((ee => {
            console.warn("Could not open motion controller", ee)
          }))
        }, this.onDisconnect = ee => {
          this.opening.has(ee.device) && this.disconnectedWhileOpening.add(ee.device);
          const Pe = this.controllers.get(ee.device);
          Pe && (this.forget(Pe), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ee = await this.hid.getDevices();
        for (const Pe of ee) await this.openController(Pe).catch((ee => {
          console.warn("Could not open motion controller", ee)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ee of [...this.controllers.values()]) this.forget(ee);
        this.onControllersChanged()
      }
      async request() {
        const ee = await this.hid.requestDevice({
          filters: Ke.l
        });
        let Pe = 0;
        for (const Ne of ee) await this.openController(Ne).catch((ee => {
          console.warn("Could not open motion controller", ee), Pe++
        }));
        return Pe
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ee => null !== (0, Ke.f)(ee.vendorId, ee.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ee => ee.kind))
      }
      forget(ee) {
        ee.device.removeEventListener("inputreport", ee.onReport), this.controllers.get(ee.device) === ee && this.controllers.delete(ee.device)
      }
      async openController(ee) {
        const Pe = (0, Ke.f)(ee.vendorId, ee.productId);
        if (!Pe || !this.running || this.controllers.has(ee) || this.opening.has(ee)) return;
        this.opening.add(ee);
        let Ne = !1;
        try {
          ee.opened || await ee.open()
        } finally {
          this.opening.delete(ee), Ne = this.disconnectedWhileOpening.delete(ee)
        }
        if (Ne) return void ee.close().catch((ee => {
          console.debug("Could not close an unplugged motion controller", ee)
        }));
        if (!this.running) return;
        const Me = {
          device: ee,
          kind: Pe,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ee => {
            this.onReport(Me, ee)
          }
        };
        this.controllers.set(ee, Me), ee.addEventListener("inputreport", Me.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Me)
        } catch (qe) {
          console.warn(`Could not turn on motion for ${Pe}`, qe), this.controllers.get(ee) === Me && (this.forget(Me), this.onControllersChanged())
        }
      }
      async enableMotion(ee) {
        let {
          device: Pe,
          kind: Ne
        } = ee;
        if ((0, Ke.j)(Ne))
          for (const Me of Ke.C[Ne]) await Pe.receiveFeatureReport(Me).catch((ee => {
            console.debug(`Motion controller feature report ${Me} unavailable`, ee)
          }));
        else
          for (let Me = 0; Me < 2; Me++)
            for (const {
                subcommand: ee,
                args: Ne
              }
              of Ke.F) await Pe.sendReport(Ke.I, (0, Ke.d)(this.switchPacketCounter++, ee, Ne)), await new Promise((ee => {
              setTimeout(ee, 60)
            }))
      }
      onReport(ee, Pe) {
        const Ne = (0, Ke.w)(ee.kind, Pe.reportId, Pe.data, ee.device.productId);
        if (!Ne) return;
        const Me = null === ee.lastEventMs ? 0 : (Pe.timeStamp - ee.lastEventMs) / 1e3;
        ee.lastEventMs = Pe.timeStamp;
        let qe = Ne.dtSec;
        if (null !== qe && Me > 0 && (qe = Math.max(.001, Math.min(.017, Me / Ne.readings.length))), null === qe && null !== Ne.sensorClock && (0, Ke.j)(ee.kind)) {
          const Pe = (0, Ke.A)(ee.kind, ee.lastClock, Ne.sensorClock);
          ee.lastClock = Ne.sensorClock, qe = 0 === Pe ? null : Pe
        }
        if (ee.lastReadingMs = Pe.timeStamp, this.isPreferred(ee, Pe.timeStamp))
          for (const Ye of Ne.readings) {
            var ye;
            this.sink(Ye, null !== (ye = qe) && void 0 !== ye ? ye : Me, `hid${ee.openedOrder}`)
          }
      }
      isPreferred(ee, Pe) {
        const Ne = ee => 1e6 * Ke.t[ee.kind] + ee.openedOrder;
        for (const Me of this.controllers.values())
          if (Me !== ee && Pe - Me.lastReadingMs < 500 && Ne(Me) < Ne(ee)) return !1;
        return !0
      }
    }
    var We = Ne(99);
    const ke = () => DeviceMotionEvent,
      De = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, We.isMobile)(),
      Je = () => {
        var ee;
        const Pe = null === (ee = window.screen.orientation) || void 0 === ee ? void 0 : ee.angle;
        return "number" === typeof Pe ? Pe : "number" === typeof window.orientation ? window.orientation : 0
      };
    class ve {
      constructor(ee, Pe) {
        this.sink = ee, this.onStateChanged = Pe, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ee => {
            console.warn("Could not enable the motion sensor", ee)
          }))
        }, this.onMotion = ee => {
          const Pe = ee.rotationRate;
          if (!Pe || null === Pe.alpha && null === Pe.beta && null === Pe.gamma) return;
          const Ne = null === this.lastEventMs ? 0 : (ee.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ee.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: je(Pe, Je()),
            accel: null
          }, Ne, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof ke().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ee = ke().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ee) return void this.listen();
        let Pe;
        this.disarmGestureRequest();
        try {
          Pe = await ee.call(DeviceMotionEvent)
        } catch (Ne) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Ne
        }
        this.wanted && ("granted" === Pe ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ee) {
        this.state !== ee && (this.state = ee, this.onStateChanged())
      }
    }
    const pe = "controllerGyroStatusChanged",
      Ae = {
        gJ: 0,
        iJ: 0
      },
      ne = ee => {
        var Pe, Ne;
        return "undefined" === typeof document || (null === (Pe = null === (Ne = document.featurePolicy) || void 0 === Ne ? void 0 : Ne.allowsFeature(ee)) || void 0 === Pe || Pe)
      };
    class Ue {
      constructor() {
        this.processor = new Ze, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ee => {
          const Pe = ee.gyroAiming && te.i.hasConnectedPad();
          var Ne, Me;
          Pe !== this.phoneRunning && (this.phoneRunning = Pe, Pe ? null === (Ne = this.phone) || void 0 === Ne || Ne.start() : null === (Me = this.phone) || void 0 === Me || Me.stop());
          if (ee.gyroAiming !== this.running) {
            var qe, ye;
            if (this.running = ee.gyroAiming, this.running) null === (qe = this.hid) || void 0 === qe || qe.start().catch((ee => {
              console.warn("Could not open motion controllers", ee)
            }));
            else null === (ye = this.hid) || void 0 === ye || ye.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          qe.l.Dx(pe, this.getStatus())
        };
        const ee = (() => {
            var ee;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ee = navigator.hid) && void 0 !== ee ? ee : null
          })(),
          Pe = ne("hid");
        this.hidBlocked = null !== ee && !Pe, this.hid = ee && Pe ? new ze(ee, ((ee, Pe, Ne) => {
          this.lastHidReadingMs = performance.now(), this.feed(ee, Pe, "player", Ne)
        }), this.publishStatus) : null;
        const Ne = ne("accelerometer") && ne("gyroscope");
        this.phoneBlocked = De() && !Ne, this.phone = De() && Ne ? new ve(((ee, Pe, Ne) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ee, Pe, "local", Ne)
        }), this.publishStatus) : null, qe.l.subscribe(se.f, this.syncWithSettings), te.i.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, se.g)()), this.publishStatus()
        })), this.syncWithSettings((0, se.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ee, Pe, Ne, Me;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ee = null === (Pe = this.hid) || void 0 === Pe ? void 0 : Pe.getConnectedKinds()) && void 0 !== ee ? ee : [],
          phoneMotion: null !== (Ne = null === (Me = this.phone) || void 0 === Me ? void 0 : Me.getState()) && void 0 !== Ne ? Ne : "off",
          padConnected: te.i.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ee;
        await (null === (ee = this.phone) || void 0 === ee ? void 0 : ee.requestPermission())
      }
      drainLookDelta() {
        const ee = performance.now();
        ee - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ee;
        const Pe = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Ne = (0, se.g)();
        return Ne.gyroAiming && (ee => {
          let {
            activation: Pe,
            isHeld: Ne,
            useButton: Me,
            gyroButton: qe
          } = ee;
          return "always" === Pe || Ne("aiming" === Pe ? Me : qe)
        })({
          activation: Ne.gyroActivation,
          isHeld: ee => le.e.isButtonHeld(ee),
          useButton: (0, Ye.i)("use"),
          gyroButton: Ne.gyroButton
        }) ? ((ee, Pe) => ({
          gJ: -ee.yawDeg * Pe * xe,
          iJ: -ee.pitchDeg * Pe * xe
        }))(Pe, Ne.gyroSensitivity) : Ae
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ee, Pe) {
        this.feed(ee, Pe, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ee, Pe, Ne, Me) {
        this.source !== Me && (this.processor.reset(), this.source = Me);
        const qe = this.processor.process(ee, Pe, Ne);
        this.pendingYawDeg += qe.yawDeg, this.pendingPitchDeg += qe.pitchDeg
      }
    }
    let we = null;
    const Ee = () => (we || (we = new Ue), we),
      Te = () => {
        const [ee, Pe] = (0, Me.useState)((() => Ee().getStatus()));
        return (0, ye.i)(pe, Pe), (0, Me.useEffect)((() => {
          Pe(Ee().getStatus())
        }), []), ee
      }
  },
  12860: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => ue,
      C: () => Ze,
      F: () => Se,
      I: () => de,
      d: () => Fe,
      f: () => le,
      j: () => Me,
      l: () => te,
      p: () => se,
      t: () => Qe,
      w: () => Xe
    });
    const Me = ee => "dualShock4" === ee || "dualSense" === ee,
      qe = 1356,
      ye = 1406,
      Ye = [{
        vendorId: qe,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: qe,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: qe,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: qe,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: qe,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: ye,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: ye,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: ye,
        productId: 8199,
        kind: "joyConRight"
      }],
      te = Ye.map((ee => {
        let {
          vendorId: Pe,
          productId: Ne
        } = ee;
        return {
          vendorId: Pe,
          productId: Ne
        }
      })),
      le = (ee, Pe) => {
        var Ne, Me;
        return null !== (Ne = null === (Me = Ye.find((Ne => Ne.vendorId === ee && Ne.productId === Pe))) || void 0 === Me ? void 0 : Me.kind) && void 0 !== Ne ? Ne : null
      },
      se = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Qe = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      xe = 2e3 / 32767,
      Re = 1 / 8192,
      Le = 936 / 13371,
      me = (ee, Pe, Ne) => ({
        x: ee.getInt16(Pe, !0) * Ne,
        y: ee.getInt16(Pe + 2, !0) * Ne,
        z: ee.getInt16(Pe + 4, !0) * Ne
      }),
      he = ee => 0 === ee.x && 0 === ee.y && 0 === ee.z,
      ue = (ee, Pe, Ne) => null === Pe ? null : "dualShock4" === ee ? 16 * (Ne - Pe & 65535) / 3 / 1e6 : (Ne - Pe >>> 0) / 3 / 1e6,
      He = (ee, Pe) => "joyConRight" === Pe ? {
        x: ee.y,
        y: -ee.z,
        z: -ee.x
      } : {
        x: -ee.y,
        y: ee.z,
        z: -ee.x
      },
      Xe = (ee, Pe, Ne, qe) => Me(ee) ? ((ee, Pe, Ne, Me) => {
        const qe = ((ee, Pe, Ne) => "dualShock4" === ee ? 1 === Pe && Ne >= 63 ? 0 : 17 === Pe && Ne >= 65 ? 2 : null : 1 === Pe && Ne >= 62 ? 0 : 49 === Pe && Ne >= 63 ? 1 : null)(ee, Pe, Ne.byteLength);
        if (null === qe) return null;
        if (2976 === Me && 1 === Pe && 0 !== (4 & Ne.getUint8(30))) return null;
        const ye = qe + ("dualShock4" === ee ? 12 : 15),
          Ye = me(Ne, ye, xe),
          te = me(Ne, ye + 6, Re);
        return he(Ye) && he(te) ? null : {
          readings: [{
            gyro: Ye,
            accel: te
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ee ? Ne.getUint16(qe + 9, !0) : Ne.getUint32(qe + 27, !0)
        }
      })(ee, Pe, Ne, qe) : ((ee, Pe, Ne) => {
        if (48 !== Pe && 49 !== Pe || Ne.byteLength < 48) return null;
        const Me = [];
        for (let qe = 0; qe < 3; qe++) {
          const Pe = me(Ne, 12 + 12 * qe, 244e-6),
            ye = me(Ne, 18 + 12 * qe, Le);
          if (he(ye) && he(Pe)) return null;
          Me.push({
            gyro: He(ye, ee),
            accel: He(Pe, ee)
          })
        }
        return {
          readings: Me,
          dtSec: .005,
          sensorClock: null
        }
      })(ee, Pe, Ne),
      de = 1,
      Ve = [0, 1, 64, 64, 0, 1, 64, 64],
      Fe = (ee, Pe, Ne) => new Uint8Array([15 & ee, ...Ve, Pe, ...Ne]),
      Se = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Ze = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12182: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ue,
      g: () => re,
      h: () => Se,
      j: () => Le.j,
      n: () => Te,
      p: () => Ee,
      r: () => Ze,
      t: () => oe,
      v: () => Le.o,
      z: () => Le.v,
      D: () => Be,
      G: () => Le.x,
      I: () => ve
    });
    var Me = Ne(64),
      qe = Ne(23),
      ye = Ne(29),
      Ye = Ne(1966),
      te = Ne(1663),
      le = Ne(12157),
      se = Ne(12190),
      Qe = Ne(12117),
      xe = Ne(12108),
      Re = Ne(12192),
      Le = Ne(1889),
      me = Ne(12110),
      he = Ne(12615),
      ue = Ne(6849),
      He = Ne(804);
    class Xe {
      constructor(ee) {
        this.deps = ee, this.pads = new Map
      }
      observe(ee, Pe, Ne) {
        if (!this.deps.touchOnly) return;
        const Me = this.pads.get(Pe.id);
        "proven" !== Me && Ne ? (this.pads.set(Pe.id, "proven"), void 0 !== Me && this.deps.onReleased(Pe, ee, ee.timestampMs - Me)) : void 0 === Me && (this.pads.set(Pe.id, ee.timestampMs), this.deps.onHeld(Pe, ee)), this.deps.setMayHide("proven" === this.pads.get(Pe.id))
      }
    }
    const de = ee => ee.values.flatMap(((ee, Pe) => ee >= me.O ? [String(Pe)] : [])).join(",") || "none",
      Ve = (ee, Pe, Me, qe, ye) => {
        const Ye = (0, Le.f)(),
          te = document.visibilityState,
          le = document.hasFocus(),
          se = "held" === ee ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Ne(5928))), Promise.resolve().then((() => Ne(1670))), Promise.resolve().then((() => Ne(846)))]).then((Ne => {
          let [{
            logControllerHudHoldToGtag: Qe
          }, {
            logClientLineFromEveryPage: xe
          }, {
            siteUsed: Re
          }] = Ne;
          Qe(ee, Pe.family, null === ye ? void 0 : Math.round(ye / 1e3)), xe(se, Fe(Pe, Me, qe, ye, Ye, te, le, Re))
        }), (() => {}))
      },
      Fe = (ee, Pe, Ne, Me, qe, ye, Ye, te) => {
        var le;
        const se = {
          pad_id: ee.id.slice(0, 120),
          pad_family: ee.family,
          pad_mapping: null !== (le = null === Ne || void 0 === Ne ? void 0 : Ne.mapping) && void 0 !== le ? le : "unread",
          pad_axes: Ne ? String(Ne.axes.length) : "unread",
          pad_buttons: Ne ? String(Ne.buttons.length) : "unread",
          pressed: de(Pe),
          ms_since_touch: null === qe ? "none" : String(Math.round(Pe.timestampMs - qe)),
          visibility: ye,
          focused: String(Ye),
          site: te
        };
        return null !== Me && (se.held_ms = String(Math.round(Me))), se
      };
    const Se = ee => !ee.repeat && !(0, he.c)(ee.key),
      Ze = "PadHidesCursor";
    let je = !1;
    const Ke = ee => {
        ee !== je && (je = ee, document.documentElement.classList.toggle(Ze, ee))
      },
      ze = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ee) {
          let Pe = !1,
            Ne = !1;
          ee.values.forEach(((ee, Me) => {
            const qe = ee >= (this.buttonsDown[Me] ? me.S : me.O);
            qe && !this.buttonsDown[Me] && (Pe = !0, Ne = !0), this.buttonsDown[Me] = qe
          }));
          return [ee.leftStick, ee.rightStick].forEach(((ee, Me) => {
            const qe = this.stickAnchors[Me];
            Math.hypot(ee.x, ee.y) < (qe ? me.S : .3) ? this.stickAnchors[Me] = null : (!qe || Math.hypot(ee.x - qe.x, ee.y - qe.y) >= .3) && (this.stickAnchors[Me] = {
              x: ee.x,
              y: ee.y
            }, Pe = !0, Ne ||= !qe)
          })), Pe && (this.lastActivityMs = ee.timestampMs), this.onlyMovedOn = Pe && !Ne, Pe
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ee) {
          return !(ee - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ee => ee)) || this.stickAnchors.some((ee => null !== ee)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ee => null !== ee))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      We = (ke = () => xe.i.getActiveGamepad(), new Xe({
        touchOnly: "touchOnly" === (0, He.d)(),
        setMayHide: Le.s,
        onHeld: (ee, Pe) => {
          Ve("held", ee, Pe, ke(), null)
        },
        onReleased: (ee, Pe, Ne) => {
          Ve("released", ee, Pe, ke(), Ne)
        }
      }));
    var ke;
    let De = null,
      Je = !1;
    const ve = () => Je;
    let pe = null,
      Ae = !1,
      ne = null;
    const Ue = () => ne;
    let we = !1;
    const Ee = (ee, Pe) => {
        if (!ze.observe(ee)) return !1;
        if (We.observe(ee, Pe, ze.isStickOffRest()), we && ze.wasOnlyMoveOn() && !(0, Le.j)()) return !1;
        we = !1, Je = !1;
        const Ne = !(0, Le.j)();
        return Ne && (De = ee, ne = !je && Ae && pe ? {
          ...pe
        } : null), Ae = !1, (0, Le.o)("gamepad"), Ke(!0), (0, Re.p)((0, le.j)()), Ne
      },
      Te = ee => !(0, Le.j)() || ee === De,
      oe = () => {
        ze.reset()
      },
      ge = () => {
        const ee = qe.d.get("activeInputDevice"),
          Pe = "gamepad" === ee ? xe.i.getActivePad() : null;
        return {
          device: ee,
          inGame: (0, te.E)(),
          padMovesMouse: null !== Pe && (0, Qe.g)(Pe.id)
        }
      },
      Ge = ee => {
        document.pointerLockElement ? pe = null : (pe ??= {
          x: 0,
          y: 0
        }, pe.x = ee.clientX, pe.y = ee.clientY)
      },
      re = () => {
        const ee = new ue.e,
          Pe = Pe => {
            ee.reset(), we = !1, (0, Le.o)(Pe)
          },
          Ne = ee => {
            if (ee.isTrusted) {
              if (ee instanceof KeyboardEvent) {
                if ((0, Le.m)(ee), !Se(ee)) return;
                Je = !0
              }
              if (ee instanceof PointerEvent && "touch" === ee.pointerType) return pe = null, void Pe("touch");
              ee instanceof PointerEvent && (Ge(ee), Ae = !0), ("pointerdown" !== ee.type || (ee => {
                let {
                  device: Pe,
                  inGame: Ne,
                  padMovesMouse: Me
                } = ee;
                return !("gamepad" === Pe && Me && Ne)
              })(ge())) && Pe("keyboardMouse")
            }
          },
          Me = ee => {
            ee.isTrusted && (pe = null, Pe("touch"))
          },
          Ye = ee => {
            ee.isTrusted && "touch" !== ee.pointerType && !ee.relatedTarget && (pe = null)
          },
          te = Ne => {
            if (!Ne.isTrusted || "touch" === Ne.pointerType) return;
            Ge(Ne);
            const Me = Ne.movementX || 0,
              ye = Ne.movementY || 0;
            if (0 === Me && 0 === ye) return;
            if (Ae = !0, Ke(!1), "keyboardMouse" === qe.d.get("activeInputDevice")) return;
            const Ye = ze.isHolding(Ne.timeStamp),
              te = ge(),
              le = (ee => {
                let {
                  device: Pe,
                  inGame: Ne,
                  padMovesMouse: Me,
                  padHolding: qe
                } = ee;
                return ("gamepad" !== Pe || !Me) && "keyboardMouse" !== Pe && (Ne || !qe)
              })({
                ...te,
                inGame: te.inGame && (0, se.e)(),
                padHolding: Ye
              });
            le && ee.add(Me, ye, Ne.timeStamp) && (Pe("keyboardMouse"), we = ze.isStickOffRest())
          },
          le = ee => {
            Ke("gamepad" === ee)
          },
          Qe = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Ne, Qe), window.addEventListener("pointerdown", Ne, Qe), window.addEventListener("wheel", Ne, Qe), window.addEventListener("touchstart", Me, Qe), window.addEventListener("pointermove", te, Qe), window.addEventListener("pointerout", Ye, Qe);
        const xe = ye.l.subscribe("appManagerUpdated|activeInputDevice", le);
        return le(qe.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Ne, Qe), window.removeEventListener("pointerdown", Ne, Qe), window.removeEventListener("wheel", Ne, Qe), window.removeEventListener("touchstart", Me, Qe), window.removeEventListener("pointermove", te, Qe), window.removeEventListener("pointerout", Ye, Qe), pe = null, ye.l.unsubscribe(xe), Ke(!1)
        }
      },
      Be = () => {
        const [ee, Pe] = (0, Me.useState)(le.j);
        return (0, Ye.i)(le.e, (() => {
          Pe((0, le.j)())
        })), (0, Ye.i)(xe.e, (() => {
          Pe((0, le.j)())
        })), ee
      }
  },
  12163: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      e: () => qe
    });
    const Me = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      qe = ee => Me.includes(ee)
  },
  12190: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      e: () => Qe,
      h: () => le,
      l: () => te
    });
    var Me = Ne(23),
      qe = Ne(2197),
      ye = Ne(2405);
    const Ye = new Map,
      te = (ee, Pe) => (Ye.has(ee) && console.warn(`Gameplay blocker "${ee}" registered twice; the newer one replaces it.`), Ye.set(ee, Pe), () => {
        Ye.get(ee) === Pe && Ye.delete(ee)
      }),
      le = () => (0, ye.h)(document.activeElement),
      se = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Pe, Ne] of Ye)
          if (!ee.includes(Pe) && Ne()) return Pe;
        return null
      },
      Qe = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Me.d.get("gameState") && (!(0, qe.r)() && (!le() && null === se(ee)))
      }
  },
  12851: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(23),
      qe = Ne(3044),
      ye = Ne(1834),
      Ye = Ne(1889),
      te = Ne(6724);
    const le = async () => {
      if ((0, Ye.j)()) {
        if (!0 !== await ye.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Me.d.get("gameState")) return
      }
      const ee = await (0, te.d)();
      "stay" !== ee && "inGame" === Me.d.get("gameState") && ("save" === ee && (0, te.g)(), (0, qe.g)())
    }
  },
  12110: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $: () => We,
      C: () => De,
      E: () => Ve,
      F: () => He,
      I: () => ue,
      L: () => se,
      O: () => Re,
      S: () => Le,
      U: () => qe,
      Y: () => Me,
      _: () => Se,
      c: () => ve,
      cb: () => Je,
      db: () => Fe,
      e: () => ke,
      g: () => Qe,
      h: () => le,
      i: () => te,
      m: () => je,
      q: () => Xe,
      r: () => Ze,
      u: () => ye,
      v: () => xe,
      y: () => de
    });
    const Me = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      qe = Me.length,
      ye = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(qe).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ee
        }
      },
      Ye = Object.fromEntries(Me.map(((ee, Pe) => [ee, Pe]))),
      te = ee => Ye[ee],
      le = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Me = Math.hypot(ee.x, ee.y);
        if (Me <= Pe) return {
          x: 0,
          y: 0
        };
        const qe = Math.min(1, (Me - Pe) / Math.max(1e-4, Ne - Pe));
        return {
          x: ee.x / Me * qe,
          y: ee.y / Me * qe
        }
      },
      se = ["exponential", "linear", "boost"],
      Qe = (ee, Pe) => {
        const Ne = Math.hypot(ee.x, ee.y);
        if (0 === Ne) return {
          x: 0,
          y: 0
        };
        const Me = ((ee, Pe) => {
          const Ne = Math.max(0, Math.min(1, ee));
          return "linear" === Pe ? Ne : Ne * Ne
        })(Ne, Pe);
        return {
          x: ee.x / Ne * Me,
          y: ee.y / Ne * Me
        }
      },
      xe = .5,
      Re = .3,
      Le = .2,
      me = te("LT"),
      he = te("RT"),
      ue = ee => ee === me || ee === he,
      He = (ee, Pe) => {
        const Ne = te(Pe);
        return ue(Ne) ? ee[Ne] > .35 : ee[Ne] >= xe
      },
      Xe = (ee, Pe) => ee.map(((ee, Ne) => ue(Ne) ? Pe[Ne] ? ee > .35 : ee >= .55 : ee >= xe)),
      de = ["Up", "Down", "Left", "Right"],
      Ve = ee => de.includes(ee),
      Fe = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ee.x, ee.y) < Pe ? null : Math.abs(ee.x) > Math.abs(ee.y) ? ee.x > 0 ? "Right" : "Left" : ee.y > 0 ? "Down" : "Up"
      },
      Se = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Ze = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      je = ["default", "slow", "off"],
      Ke = 800,
      ze = 250,
      We = (ee, Pe) => "off" === Pe ? null : "slow" === Pe ? {
        initialDelayMs: Math.max(ee.initialDelayMs, Ke),
        intervalMs: Math.max(ee.intervalMs, ze)
      } : ee;
    class ke {
      constructor(ee) {
        this.readTiming = ee, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ee, Pe) {
        return ee ? this.held ? !!(this.timing && Pe >= this.nextFireMs) && (this.nextFireMs = Pe + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Pe + (null !== (Ne = null === (Me = this.timing) || void 0 === Me ? void 0 : Me.initialDelayMs) && void 0 !== Ne ? Ne : 0), !0) : (this.held = !1, !1);
        var Ne, Me
      }
      reset() {
        this.held = !1
      }
    }
    const De = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Je = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class ve {
      constructor(ee) {
        this.timer = ee, this.direction = null
      }
      update(ee, Pe) {
        return ee !== this.direction && (this.timer.reset(), this.direction = ee), this.timer.update(null !== ee, Pe) ? ee : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12667: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      f: () => ye
    });
    let Me = -1 / 0;
    const qe = () => {
        Me = performance.now()
      },
      ye = ee => performance.now() - Me < ee
  },
  12619: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      i: () => ye
    });
    var Me = Ne(12157),
      qe = Ne(12110);
    const ye = ee => (0, qe.$)(ee, (0, Me.g)().buttonRepeat),
      Ye = ee => new qe.e((() => ye(ee)))
  },
  12171: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      e: () => ye,
      i: () => te
    });
    var Me = Ne(29),
      qe = Ne(12157);
    const ye = (ee, Pe) => "OpenShop" === ee ? "shop" === Pe : "OpenLobbyLeaderboard" !== ee || "leaderboard" === Pe;
    let Ye = !1;
    const te = ee => {
        ee !== Ye && (Ye = ee, Me.l.Dx(qe.e, (0, qe.g)()))
      },
      le = () => ((ee, Pe) => "shop" === ee && Pe ? "shop" : "leaderboard")((0, qe.g)().leaderboardButton, Ye)
  },
  12165: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => Fe,
      E: () => Re,
      H: () => Le,
      L: () => xe,
      O: () => Ve,
      Q: () => se,
      S: () => He,
      V: () => ze,
      Y: () => de,
      Z: () => he,
      bb: () => ue,
      c: () => Ae,
      db: () => me,
      eb: () => Xe,
      f: () => Ue,
      i: () => We,
      ib: () => Je,
      j: () => Ye,
      l: () => Ke,
      lb: () => ye,
      n: () => Ze,
      o: () => ve,
      ob: () => Se,
      q: () => pe,
      sb: () => ne,
      u: () => Qe,
      wb: () => je,
      x: () => le,
      z: () => te
    });
    var Me = Ne(12148),
      qe = Ne(12110);
    const ye = {
        min: 25,
        max: 500,
        step: 5
      },
      Ye = {
        min: 25,
        max: 100,
        step: 5
      },
      te = {
        min: 0,
        max: .4,
        step: .01
      },
      le = {
        min: 25,
        max: 300,
        step: 5
      },
      se = {
        min: .5,
        max: 6,
        step: .1
      },
      Qe = (ee, Pe) => {
        if (!Number.isFinite(ee)) return Pe.min;
        const Ne = Pe.min + Math.round((ee - Pe.min) / Pe.step) * Pe.step,
          Me = Math.min(Pe.max, Math.max(Pe.min, Ne));
        return Math.round(1e3 * Me) / 1e3
      },
      xe = ee => `${Math.round(ee)}%`,
      Re = ee => xe(100 * ee),
      Le = ee => `${ee.toFixed(1)}\xd7`,
      me = [{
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
      he = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      ue = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      He = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Xe = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      de = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Ve = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Fe = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Se = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Ze = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      je = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Ke = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ze = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      We = {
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
      ke = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      De = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Je = Me.g.map((ee => {
        let {
          group: Pe,
          actions: Ne
        } = ee;
        const Me = Ne.map((ee => ({
          kind: "action",
          action: ee
        })));
        return {
          titleKey: ke[Pe],
          rows: "gameplay" === Pe ? [...De, ...Me] : Me
        }
      })),
      ve = qe.Y.filter((ee => "Home" !== ee)),
      pe = 1e4;
    class Ae {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ee, this.openButton = Pe, this.accepts = Ne, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ee, Pe) {
        var Ne;
        this.updateIgnored(ee, Pe);
        const Me = Pe - (null !== (Ne = this.startMs) && void 0 !== Ne ? Ne : Pe) >= 250;
        for (const qe of ve)
          if (qe !== this.cancelButton && Me && !this.ignoredUntilMs.has(qe) && ee.wasPressed(qe) && this.accepts(qe)) return {
            kind: "bind",
            button: qe
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ee.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Pe
        }
        return null === this.cancelDownAtMs ? null : ee.isHeld(this.cancelButton) && Pe - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ee.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ee) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ee - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ee, Pe) {
        if (null === this.startMs) {
          this.startMs = Pe;
          for (const Pe of ve) ee.isDown(Pe) && this.ignoredUntilMs.set(Pe, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Pe + 250)
        }
        for (const [Ne, Me] of this.ignoredUntilMs) {
          const qe = ee.isDown(Ne);
          Me === 1 / 0 ? qe || Ne !== this.openButton ? qe || this.ignoredUntilMs.delete(Ne) : this.ignoredUntilMs.set(Ne, Pe + 250) : Pe >= Me ? this.ignoredUntilMs.delete(Ne) : qe && this.ignoredUntilMs.set(Ne, 1 / 0)
        }
      }
    }
    const ne = 6e3;
    class Ue {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ee, Pe) {
        let {
          pressed: Ne,
          held: Me
        } = ee;
        if (Ne) {
          const ee = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ee && Pe - ee < 1500 ? [...this.pressesAtMs, Pe] : [Pe], this.pressesAtMs.length >= 3) return 1
        }
        return Me ? (this.downAtMs ??= Pe, Math.min(1, (Pe - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12704: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Le,
      c: () => Re,
      f: () => qe.h,
      g: () => qe.i,
      j: () => qe.j,
      k: () => qe.m
    });
    var Me = Ne(3186),
      qe = Ne(1639);
    const ye = ee => {
        const Pe = [];
        let Ne = ee;
        for (; Ne && Ne !== document.body;) {
          const ee = getComputedStyle(Ne).zIndex;
          "auto" !== ee && Pe.push(Number(ee) || 0), Ne = Ne.parentElement
        }
        return Pe.reverse()
      },
      Ye = (ee, Pe) => {
        const Ne = ((ee, Pe) => {
          const Ne = Math.max(ee.length, Pe.length);
          for (let ye = 0; ye < Ne; ye++) {
            var Me, qe;
            const Ne = (null !== (Me = ee[ye]) && void 0 !== Me ? Me : 0) - (null !== (qe = Pe[ye]) && void 0 !== qe ? qe : 0);
            if (0 !== Ne) return Ne
          }
          return 0
        })(ye(ee), ye(Pe));
        if (0 !== Ne) return Ne > 0;
        if (ee.contains(Pe)) return !1;
        if (Pe.contains(ee)) return !0;
        const Me = ee.compareDocumentPosition(Pe);
        return !!(Me & Node.DOCUMENT_POSITION_PRECEDING) || !(Me & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      te = (ee, Pe) => {
        var Ne;
        return null !== (Ne = Ye(ee.root, Pe.root)) && void 0 !== Ne ? Ne : ee.order > Pe.order
      },
      le = (ee, Pe) => Pe.some((Pe => !Pe.contains(ee) && !ee.contains(Pe) && !0 === Ye(Pe, ee)));
    let se = null,
      Qe = null,
      xe = -1;
    const Re = () => {
        var ee;
        const Pe = null === (ee = document.timeline) || void 0 === ee ? void 0 : ee.currentTime,
          Ne = "number" === typeof Pe ? Pe : null;
        if (null !== Ne && Ne === Qe && xe === (0, qe.c)()) return se;
        let ye = null;
        const Ye = [],
          Re = [...document.querySelectorAll("[data-pad-covers]")].filter(Me.m);
        for (const se of (0, qe.f)()) {
          const ee = se.getRoot(),
            Pe = !!ee && (0, Me.m)(ee) && !le(ee, Re);
          if (se.shown && !Pe && Ye.push(se), se.shown = Pe, !ee || !Pe) continue;
          const Ne = {
            layer: se,
            root: ee,
            order: se.order
          };
          ye && !te(Ne, ye) || (ye = Ne)
        }
        se = ye, Qe = Ne, xe = (0, qe.c)();
        for (const Me of Ye)(0, qe.g)(Me);
        return se
      },
      Le = () => {
        const ee = Re();
        return !(null === ee || void 0 === ee || !ee.layer.close) && (ee.layer.close(), Qe = null, !0)
      }
  },
  12838: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Pe * ee.length))]
    }

    function qe(ee) {
      return ee.toFixed(1)
    }
    Ne.d(Pe, {
      d: () => qe,
      h: () => Me
    })
  },
  12717: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      g: () => qe
    });
    var Me = Ne(29);
    const qe = "localBlockBroken";

    function ye() {
      return {
        onPlayerChangeBlock(ee, Pe, Ne, ye, Ye, te) {
          "Air" === te && Me.l.Dx(qe)
        }
      }
    }
  },
  12697: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(1597);

    function qe(ee, Pe) {
      var Ne, qe;
      try {
        const Ne = (0, Me.c)();
        if ("function" === typeof Ne) {
          const Me = new Ne(ee, Pe);
          if (Me.type === ee) return Me
        }
      } catch {}
      const ye = document.createEvent("Event");
      return ye.initEvent(ee, null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.bubbles) && void 0 !== Ne && Ne, null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.cancelable) && void 0 !== qe && qe), ye
    }
  },
  12884: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      d: () => Ye,
      e: () => te,
      h: () => le
    });
    var Me = Ne(29);
    const qe = "touchSprintChanged";
    let ye = !0;

    function Ye() {
      return ye
    }

    function te(ee) {
      ee !== ye && (ye = ee, Me.l.Dx(qe, ee))
    }

    function le(ee, Pe) {
      return null !== ee && null !== Pe && ee > Pe
    }
  },
  12206: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12210: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12219: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12225: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12227: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12236: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12238: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12246: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12248: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12251: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12258: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12262: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12268: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12274: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12282: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12289: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12298: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12305: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12310: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12312: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12321: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12323: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12326: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12333: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12336: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12339: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12346: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12349: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12354: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12361: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12366: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12369: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12375: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12384: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12389: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12396: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12402: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12408: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12415: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12419: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12426: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12431: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12435: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12444: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12450: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12456: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12458: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12463: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12466: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12472: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12474: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12481: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12488: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12490: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12492: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12500: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12503: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12505: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12512: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12519: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12523: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12530: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12537: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12546: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12548: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12556: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12562: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12566: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12571: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12578: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12586: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12593: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12596: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12600: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12604: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12611: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);