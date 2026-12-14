export const id = 38;
export const ids = [38];
export const modules = {
  11161: (pp, op, gp) => {
    var Zp = {
      "./nintendo/A.svg": 11169,
      "./nintendo/B.svg": 11172,
      "./nintendo/Down.svg": 11179,
      "./nintendo/Home.svg": 11185,
      "./nintendo/LB.svg": 11187,
      "./nintendo/LS.svg": 11192,
      "./nintendo/LT.svg": 11199,
      "./nintendo/Left.svg": 11205,
      "./nintendo/LeftStick.svg": 11212,
      "./nintendo/Menu.svg": 11221,
      "./nintendo/RB.svg": 11228,
      "./nintendo/RS.svg": 11230,
      "./nintendo/RT.svg": 11236,
      "./nintendo/Right.svg": 11241,
      "./nintendo/RightStick.svg": 11244,
      "./nintendo/Up.svg": 11251,
      "./nintendo/View.svg": 11260,
      "./nintendo/X.svg": 11263,
      "./nintendo/Y.svg": 11265,
      "./playstation/A.svg": 11273,
      "./playstation/B.svg": 11276,
      "./playstation/Down.svg": 11284,
      "./playstation/Home.svg": 11288,
      "./playstation/LB.svg": 11295,
      "./playstation/LS.svg": 11304,
      "./playstation/LT.svg": 11311,
      "./playstation/Left.svg": 11315,
      "./playstation/LeftStick.svg": 11320,
      "./playstation/Menu.svg": 11324,
      "./playstation/RB.svg": 11327,
      "./playstation/RS.svg": 11336,
      "./playstation/RT.svg": 11344,
      "./playstation/Right.svg": 11347,
      "./playstation/RightStick.svg": 11349,
      "./playstation/Up.svg": 11358,
      "./playstation/View.svg": 11364,
      "./playstation/X.svg": 11371,
      "./playstation/Y.svg": 11373,
      "./steamdeck/A.svg": 11377,
      "./steamdeck/B.svg": 11386,
      "./steamdeck/Down.svg": 11395,
      "./steamdeck/Home.svg": 11403,
      "./steamdeck/LB.svg": 11412,
      "./steamdeck/LS.svg": 11420,
      "./steamdeck/LT.svg": 11426,
      "./steamdeck/Left.svg": 11431,
      "./steamdeck/LeftStick.svg": 11436,
      "./steamdeck/Menu.svg": 11440,
      "./steamdeck/RB.svg": 11442,
      "./steamdeck/RS.svg": 11449,
      "./steamdeck/RT.svg": 11452,
      "./steamdeck/Right.svg": 11460,
      "./steamdeck/RightStick.svg": 11469,
      "./steamdeck/Up.svg": 11476,
      "./steamdeck/View.svg": 11478,
      "./steamdeck/X.svg": 11482,
      "./steamdeck/Y.svg": 11487,
      "./xbox/A.svg": 11491,
      "./xbox/B.svg": 11495,
      "./xbox/Down.svg": 11498,
      "./xbox/Home.svg": 11503,
      "./xbox/LB.svg": 11508,
      "./xbox/LS.svg": 11517,
      "./xbox/LT.svg": 11520,
      "./xbox/Left.svg": 11522,
      "./xbox/LeftStick.svg": 11525,
      "./xbox/Menu.svg": 11533,
      "./xbox/RB.svg": 11537,
      "./xbox/RS.svg": 11541,
      "./xbox/RT.svg": 11548,
      "./xbox/Right.svg": 11555,
      "./xbox/RightStick.svg": 11559,
      "./xbox/Up.svg": 11562,
      "./xbox/View.svg": 11565,
      "./xbox/X.svg": 11570,
      "./xbox/Y.svg": 11574
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 11161
  },
  11634: (pp, op, gp) => {
    function Zp(pp) {
      return !(!pp.lobbyLeaderboardInfo && !pp.lobbyManage)
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  11669: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      e: () => zp,
      f: () => Op,
      j: () => ap
    });
    var Zp = gp(2637);

    function Tp() {
      var pp, op;
      return null !== (pp = null === (op = Zp.d.get("_spectatorHud")) || void 0 === op ? void 0 : op.watchingId) && void 0 !== pp ? pp : null
    }

    function zp() {
      return null !== Tp()
    }

    function Op(pp) {
      return function() {
        zp() || pp(...arguments)
      }
    }

    function Dp(pp, op) {
      if (null === pp || void 0 === pp) return !1;
      const gp = Tp();
      return null === gp ? op(pp) : `${pp}` === `${gp}`
    }

    function ap(pp) {
      let op = Tp();
      return Zp.d.subscribe("_spectatorHud", (() => {
        const gp = Tp();
        gp !== op && (op = gp, pp(gp))
      }))
    }
  },
  11103: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => Tp,
      g: () => zp,
      i: () => bp,
      l: () => lp,
      m: () => Bp,
      p: () => Dp,
      r: () => Zp,
      t: () => jp,
      v: () => qp
    });
    const Zp = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Tp = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Zp
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      zp = {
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
      Op = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Dp = pp => {
        var op;
        return null !== (op = Op.find((op => op.includes(pp)))) && void 0 !== op ? op : [pp]
      },
      ap = Object.fromEntries(Tp.flatMap((pp => {
        let {
          group: op,
          actions: gp
        } = pp;
        return gp.map((pp => [pp, op]))
      }))),
      Bp = pp => ap[pp],
      Ip = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      lp = pp => {
        var op;
        return [Bp(pp), ...null !== (op = Ip[pp]) && void 0 !== op ? op : []]
      },
      bp = new Set(["menu", "inventory", "keyboard"]),
      jp = {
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
      qp = new Set(["forward", "backward", "left", "right"])
  },
  11100: (pp, op, gp) => {
    gp.d(op, {
      A: () => kp,
      B: () => Fp,
      D: () => dp,
      E: () => yp,
      H: () => Ip,
      J: () => Ap,
      L: () => Lp,
      d: () => rp,
      e: () => vp,
      i: () => bp,
      m: () => jp,
      o: () => Mp,
      s: () => Jp,
      v: () => sp,
      x: () => Vp
    });
    var Zp = gp(11103),
      Tp = gp(11111),
      zp = gp(11076),
      Op = gp(11123);
    const Dp = pp => {
        var op, gp;
        return null !== (op = null === (gp = Zp.c.find((op => {
          let [gp] = op;
          return gp === pp
        }))) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : pp
      },
      ap = (pp, op) => {
        var gp;
        const Tp = Dp(op);
        return null !== (gp = pp[Tp]) && void 0 !== gp ? gp : Zp.g[Tp]
      },
      Bp = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((pp => {
        let [op, gp] = pp;
        return [
          [op, gp],
          [gp, op]
        ]
      }))),
      Ip = (pp, op) => null !== pp && void 0 !== pp ? pp : "nintendo" === op,
      lp = pp => Ip((0, Tp.j)().swapConfirmBack, (0, Tp.n)()) && Bp.get(pp) || pp,
      bp = pp => ap((0, Tp.j)().bindings, lp(pp)),
      jp = pp => Zp.g[Dp(lp(pp))],
      qp = Object.keys(Zp.g),
      Cp = pp => "gameplay" === (0, Zp.m)(pp) ? ["gameplay"] : (0, Zp.l)(pp),
      ip = (pp, op) => {
        const gp = Cp(op);
        return Cp(pp).some((pp => gp.includes(pp)))
      },
      Up = (pp, op, gp) => {
        const Tp = ap(pp, op),
          Op = new Set((0, Zp.p)(op)),
          Bp = [...Op];
        for (let Zp = Bp.pop(); Zp; Zp = Bp.pop())
          for (const op of qp) {
            const zp = ap(pp, op);
            Op.has(op) || zp !== gp && zp !== Tp || !ip(Zp, op) || (Op.add(op), Bp.push(op))
          }
        const Ip = {
          ...pp
        };
        for (const lp of Op) {
          const op = ap(pp, lp) === Tp ? gp : Tp,
            Op = (0, Zp.l)(lp).some((pp => Zp.i.has(pp)));
          if ((0, zp.C)(op) && Op) return null;
          Ip[Dp(lp)] = op
        }
        for (const zp of Object.keys(Ip)) Ip[zp] === Zp.g[zp] && delete Ip[zp];
        return Ip
      },
      rp = (pp, op) => null !== Up((0, Tp.j)().bindings, lp(pp), op),
      dp = (pp, op) => {
        if (bp(pp) === op) return !0;
        const gp = Up((0, Tp.j)().bindings, lp(pp), op);
        return !!gp && ((0, Tp.q)({
          bindings: gp
        }), !0)
      },
      Vp = (pp, op) => {
        const gp = (0, Zp.p)(op);
        return qp.filter((op => Dp(op) === op && !gp.includes(op) && ap(pp, lp(op)) !== bp(op)))
      },
      vp = ["southpaw", "triggersSwapped"],
      Sp = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Rp = pp => Object.keys(Sp[pp]),
      Fp = (pp, op) => "southpaw" === pp ? op.swapSticks : Rp(pp).every((gp => ap(op.bindings, gp) === Sp[pp][gp])),
      Ap = (pp, op) => {
        const gp = (0, Tp.j)();
        let zp = gp.bindings;
        for (const Tp of Rp(pp)) {
          const gp = op ? Sp[pp][Tp] : Zp.g[Tp];
          if (zp = Up(zp, Tp, gp), !zp) return !1
        }
        return (0, Tp.q)({
          swapSticks: "southpaw" === pp ? op : gp.swapSticks,
          bindings: zp
        }), !0
      },
      yp = () => {
        (0, Tp.q)({
          swapSticks: !1,
          bindings: {}
        })
      },
      sp = () => (0, Tp.j)().swapSticks ? "RightStick" : "LeftStick",
      Jp = () => (0, Tp.j)().swapSticks ? "LeftStick" : "RightStick",
      Lp = pp => (0, Tp.j)().swapSticks && (0, zp.C)(pp),
      kp = pp => Lp(pp) ? sp() : Jp(),
      Mp = pp => {
        if (Zp.v.has(pp)) return sp();
        const op = Zp.t[pp];
        return op && ("leaderboard" !== op || (0, Op.f)(pp, (0, Op.b)())) ? bp(op) : null
      }
  },
  11060: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      ControllerCategory: () => SD,
      ControllerGlyph: () => FT,
      ControllerRoot: () => vO,
      PadLobbyShortcuts: () => wO,
      PadSneakChip: () => JO,
      PadTooltip: () => kO,
      attachPressToContinue: () => hO,
      getBoundButton: () => Ip.i,
      getControllerSettings: () => bp.j,
      getGlyphForNoaAction: () => Ip.o,
      getInventoryCursorState: () => FD,
      getMenuShortcutButton: () => oZ,
      getPadGlyphIconName: () => AO,
      getPadGlyphIconUrl: () => yO,
      getPadRepeatTiming: () => Cp.f,
      handOverPadFocus: () => yD,
      hasActivePad: () => RD,
      isPadSteppingSlots: () => AD
    });
    const Zp = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Tp = gp(1521),
      zp = gp(1912),
      Op = gp(11067),
      Dp = gp(79),
      ap = gp(18),
      Bp = gp(20),
      Ip = gp(11100),
      lp = gp(11131),
      bp = gp(11111),
      jp = gp(11140),
      qp = gp(11076),
      Cp = gp(11580),
      ip = gp(11585),
      Up = gp(2255);
    const rp = (pp, op, gp) => Math.max(op, Math.min(gp, pp)),
      dp = pp => Math.min(pp.width, pp.height) / 720,
      Vp = pp => Math.max(.15, pp);
    class vp {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(pp, op) {
        const gp = Math.hypot(pp.x, pp.y) >= (pp => Math.max(.3, pp))(op);
        return this.locked ? (this.locked = gp, !1) : gp
      }
    }
    const Sp = (pp, op) => {
        const gp = rp(op.dtMs, 0, 100),
          Zp = gp / 1e3,
          Tp = dp(op.viewport) * (op.cursorSpeedPercent / 100),
          zp = (0, qp.i)(op.stick, Vp(op.moveDeadzone)),
          Op = Math.hypot(zp.x, zp.y),
          Dp = ((pp, op, gp) => {
            if (op < .3) return 0;
            const Zp = gp / 350;
            return op >= .85 ? Math.min(1, pp + Zp) : Math.max(0, pp - Zp)
          })(pp.speedRamp, Op, gp);
        let ap = pp.x,
          Bp = pp.y;
        if (Op > 0) {
          const pp = .45 + .55 * Dp,
            gp = op.context.overInteractive ? .45 : 1,
            Ip = 1400 * (pp => {
              const op = rp(pp, 0, 1);
              return .3 * op + .7 * op * op
            })(Op) * Tp * pp * gp;
          ap += zp.x / Op * Ip * Zp, Bp += zp.y / Op * Ip * Zp
        }
        const Ip = Math.hypot(op.dpad.x, op.dpad.y);
        if (Ip > 0) {
          const pp = 500 * Tp;
          ap += op.dpad.x / Ip * pp * Zp, Bp += op.dpad.y / Ip * pp * Zp
        }
        const lp = op.context.magnetTarget;
        if (lp && Op < .3 && 0 === Ip) {
          const pp = ((pp, op, gp, Zp, Tp) => {
            const zp = op.x - pp.x,
              Op = op.y - pp.y,
              Dp = Math.hypot(zp, Op);
            if (0 === Dp) return {
              x: 0,
              y: 0
            };
            const ap = Math.min(Dp, Tp * (1 - Zp / .3));
            let Bp = zp / Dp * ap,
              Ip = Op / Dp * ap;
            if (Zp > 0) {
              const pp = gp.x / Zp,
                op = gp.y / Zp,
                Tp = Bp * pp + Ip * op;
              Tp < 0 && (Bp -= Tp * pp, Ip -= Tp * op)
            }
            return {
              x: Bp,
              y: Ip
            }
          })({
            x: ap,
            y: Bp
          }, lp, zp, Op, 120 * dp(op.viewport) * Zp);
          ap += pp.x, Bp += pp.y
        }
        return {
          x: rp(ap, 0, Math.max(0, op.viewport.width - 1)),
          y: rp(Bp, 0, Math.max(0, op.viewport.height - 1)),
          speedRamp: Dp
        }
      },
      Rp = pp => {
        const op = (0, qp.i)(pp, .2);
        return 0 !== op.x || 0 !== op.y
      },
      Fp = (pp, op) => {
        const gp = (0, qp.i)(pp, .2),
          Zp = Math.hypot(gp.x, gp.y);
        if (0 === Zp) return {
          x: 0,
          y: 0
        };
        const Tp = Zp * Zp * 1600,
          zp = rp(op, 0, 100) / 1e3;
        return {
          x: gp.x / Zp * Tp * zp,
          y: gp.y / Zp * Tp * zp
        }
      },
      Ap = (pp, op) => "y" === op ? pp.scrollHeight > pp.clientHeight + 1 : pp.scrollWidth > pp.clientWidth + 1,
      yp = (pp, op) => {
        if (!Ap(pp, op)) return !1;
        const gp = getComputedStyle(pp),
          Zp = "y" === op ? gp.overflowY : gp.overflowX;
        return "auto" === Zp || "scroll" === Zp
      },
      sp = (pp, op, gp) => {
        for (let zp = pp instanceof HTMLElement ? pp : null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.parentElement) && void 0 !== Zp ? Zp : null; zp; zp = zp.parentElement) {
          var Zp;
          if (yp(zp, op)) return zp;
          if (zp === gp) return null
        }
        if (gp) return null;
        const Tp = document.scrollingElement;
        return Tp instanceof HTMLElement && Ap(Tp, op) ? Tp : null
      },
      Jp = new WeakMap,
      Lp = (pp, op) => {
        const gp = performance.now(),
          Zp = Jp.get(pp);
        if (Zp && Zp.axis === op && gp - Zp.atMs < 500 && (!Zp.container || Zp.container.isConnected)) return Zp.container;
        const Tp = kp(pp, op);
        return Jp.set(pp, {
          axis: op,
          atMs: gp,
          container: Tp
        }), Tp
      },
      kp = (pp, op) => {
        let gp = yp(pp, op) ? pp : null,
          Zp = gp ? gp.clientWidth * gp.clientHeight : 0;
        for (const Tp of pp.querySelectorAll("*")) {
          const pp = Tp.clientWidth * Tp.clientHeight;
          pp > Zp && yp(Tp, op) && (gp = Tp, Zp = pp)
        }
        return gp
      },
      Mp = (pp, op, gp) => "y" === op ? gp < 0 ? pp.scrollTop > 0 : pp.scrollTop + pp.clientHeight < pp.scrollHeight - 1 : gp < 0 ? pp.scrollLeft > 0 : pp.scrollLeft + pp.clientWidth < pp.scrollWidth - 1,
      np = (pp, op, gp) => {
        "y" === op ? pp.scrollBy({
          top: gp,
          behavior: "instant"
        }) : pp.scrollBy({
          left: gp,
          behavior: "instant"
        })
      },
      Xp = pp => {
        if (!pp || pp === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const op = pp.getBoundingClientRect(),
          gp = Math.max(0, op.left),
          Zp = Math.max(0, op.top);
        return new DOMRect(gp, Zp, Math.min(window.innerWidth, op.right) - gp, Math.min(window.innerHeight, op.bottom) - Zp)
      },
      mp = (pp, op) => pp.left < op.right && op.left < pp.right && pp.top < op.bottom && op.top < pp.bottom;
    var Wp = gp(64),
      cp = gp(1396),
      Gp = gp.n(cp),
      wp = gp(1620);
    let Pp = 0,
      Hp = !1;
    class Yp {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(pp) {
        this.element = pp, this.shownKey = "", this.gap = null
      }
      show(pp) {
        const op = this.element;
        if (!op) return;
        const gp = pp ? this.keepOnScreen(op, pp) : null,
          Zp = gp ? `${gp.left},${gp.top},${gp.width},${gp.height}` : "";
        if (Zp === this.shownKey) return;
        const Tp = "" === this.shownKey;
        this.shownKey = Zp, op.classList.toggle("Visible", null !== gp), gp && (op.classList.toggle("Snap", Tp), op.style.width = `${gp.width}px`, op.style.height = `${gp.height}px`, op.style.transform = `translate(${gp.left}px, ${gp.top}px)`, Tp && (op.offsetWidth, op.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(pp, op) {
        var gp;
        const Zp = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Hp){Hp=!0;const pp=document.createElement("div");pp.setAttribute("aria-hidden","true"),pp.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(pp),new ResizeObserver((()=>{Pp++})).observe(pp)}return String(Pp)})()}`;
        (null === (gp = this.gap) || void 0 === gp ? void 0 : gp.key) !== Zp && (this.gap = {
          px: parseFloat(getComputedStyle(pp).paddingLeft) || 0,
          key: Zp
        });
        const Tp = this.gap.px + 2,
          zp = Math.max(op.left, Tp),
          Op = Math.max(op.top, Tp),
          Dp = Math.min(op.left + op.width, window.innerWidth - Tp),
          ap = Math.min(op.top + op.height, window.innerHeight - Tp);
        return Dp <= zp || ap <= Op ? op : {
          left: zp,
          top: Op,
          width: Dp - zp,
          height: ap - Op
        }
      }
    }
    const xp = pp => {
      let {
        placer: op,
        className: gp
      } = pp;
      const Zp = (0, Wp.useCallback)((pp => {
        op.setElement(pp)
      }), [op]);
      return (0, wp.jsx)("div", {
        ref: Zp,
        className: Gp()("PadReticle", gp),
        "aria-hidden": !0
      })
    };
    var Qp = gp(11587);
    const Ep = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const hp = new class {
      constructor() {
        this.state = Ep, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(pp) {
        if (op = this.state, gp = pp, (op.visible || gp.visible) && (op.visible !== gp.visible || op.x !== gp.x || op.y !== gp.y || op.pressed !== gp.pressed)) {
          var op, gp;
          this.state = pp;
          for (const op of this.listeners) op(pp)
        }
      }
      hide() {
        this.set(Ep)
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    };
    var tp = gp(11601);
    const ep = (pp, op) => {
        let {
          kind: gp,
          holding: Zp,
          hasPress: Tp,
          hasBack: zp,
          slotHasItem: Op
        } = op;
        switch (pp) {
          case "primary":
            return "slot" === gp ? "slotPrimary" : "recipe" === gp || "button" === gp ? Tp ? "pressPrimary" : "click" : "textField" === gp ? "openKeyboard" : null;
          case "secondary":
            return "slot" === gp ? "slotSecondary" : "button" !== gp && "recipe" !== gp || !Tp ? null : "pressSecondary";
          case "quickMove":
            return "slot" === gp && Op ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === gp && Op && !Zp ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Zp ? "cancel" : zp ? "pressBack" : "close"
        }
      },
      fp = pp => {
        const op = [];
        if (pp.hotbarPicking) return op.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), op.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), op;
        if (pp.holding) "slot" === pp.kind ? (op.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), op.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === pp.kind && op.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), op.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), op.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), pp.openButtonCloses && op.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var gp;
          "slot" === pp.kind && pp.slotHasItem ? (op.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), op.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), op.push({
            actions: ["inventoryQuickMove"],
            labelKey: pp.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), op.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), op.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== pp.kind && "recipe" !== pp.kind || !pp.pressHints ? "button" === pp.kind || "recipe" === pp.kind ? op.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === pp.kind && op.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (pp.pressHints.primary && op.push({
            actions: ["inventoryPrimary"],
            labelKey: pp.pressHints.primary
          }), pp.pressHints.secondary && op.push({
            actions: ["inventorySecondary"],
            labelKey: pp.pressHints.secondary
          }));
          const Zp = null === (gp = pp.pressHints) || void 0 === gp ? void 0 : gp.back;
          Zp && op.push({
            actions: ["inventoryClose"],
            labelKey: Zp
          });
          const Tp = [];
          pp.openButtonCloses && Tp.push("inventory"), Zp || Tp.push("inventoryClose"), Tp.length > 0 && op.push({
            actions: Tp,
            labelKey: "inventoryClose"
          })
        }
        return op.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), pp.hasCategories ? op.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : pp.hasList && op.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), op
      };
    var Kp = gp(11609),
      Np = gp(3117);
    class po {
      constructor(pp) {
        this.probes = pp, this.byContainer = new Map, this.byParent = new Map
      }
      find(pp, op) {
        const gp = sp(pp, "y", op);
        if (!gp) return null;
        let Zp = this.byContainer.get(gp);
        return Zp || (this.probes.push({
          element: gp,
          rect: To(gp.getBoundingClientRect())
        }), Zp = {
          container: gp,
          box: Xp(gp),
          group: Zo(gp)
        }, this.byContainer.set(gp, Zp)), Zp
      }
      findForParent(pp, op) {
        let gp = this.byParent.get(pp);
        return void 0 === gp && (gp = this.find(pp, op), this.byParent.set(pp, gp)), gp
      }
    }
    const oo = new WeakMap;
    let go = 0;
    const Zo = pp => {
        let op = oo.get(pp);
        return op || (op = "el:" + go++, oo.set(pp, op)), op
      },
      To = pp => ({
        left: pp.left,
        top: pp.top,
        width: pp.width,
        height: pp.height
      }),
      zo = pp => pp.width > 0 && pp.height > 0,
      Oo = (pp, op) => zo(pp) && pp.left + pp.width > 0 && pp.top + pp.height > 0 && pp.left < op.width && pp.top < op.height,
      Do = (pp, op, gp) => {
        const Zp = pp.top + pp.height / 2;
        return Oo(pp, op) && (!gp || Zp >= gp.top && Zp <= gp.bottom)
      },
      ao = pp => ({
        x: pp.left + pp.width / 2,
        y: pp.top + pp.height / 2
      }),
      Bo = (pp, op, gp) => pp < 0 ? gp >= 0 ? 0 : op - 1 : ((pp + gp) % op + op) % op,
      Io = pp => "Left" === pp || "Right" === pp,
      bo = (pp, op, gp) => {
        const Zp = Io(gp),
          Tp = Zp ? pp.top : pp.left,
          zp = Zp ? pp.height : pp.width,
          Op = Zp ? op.top : op.left,
          Dp = Zp ? op.height : op.width,
          ap = Math.max(0, Math.max(Op - (Tp + zp), Tp - (Op + Dp)));
        return zp > 1.5 * Dp ? {
          gap: ap,
          offset: Math.max(0, Op - Tp) + .1 * Math.max(0, Tp - Op)
        } : {
          gap: ap,
          offset: Math.abs(Op + Dp / 2 - (Tp + zp / 2))
        }
      },
      jo = (pp, op, gp) => {
        const Zp = ((pp, op, gp) => {
          const Zp = ao(pp),
            Tp = ao(op),
            zp = Io(gp) ? Math.min(pp.width, op.width) / 4 : Math.min(pp.height, op.height) / 4;
          switch (gp) {
            case "Right":
              return Tp.x - Zp.x >= zp ? Math.max(0, op.left - (pp.left + pp.width)) : null;
            case "Left":
              return Zp.x - Tp.x >= zp ? Math.max(0, pp.left - (op.left + op.width)) : null;
            case "Down":
              return Tp.y - Zp.y >= zp ? Math.max(0, op.top - (pp.top + pp.height)) : null;
            case "Up":
              return Zp.y - Tp.y >= zp ? Math.max(0, pp.top - (op.top + op.height)) : null
          }
        })(pp, op, gp);
        if (null === Zp) return null;
        const Tp = bo(pp, op, gp);
        return Zp + 3 * Tp.gap + .5 * Tp.offset
      },
      qo = (pp, op) => op.visible || null !== op.scrollGroup && op.scrollGroup === pp.scrollGroup,
      Co = (pp, op, gp, Zp) => {
        let Tp = null,
          zp = 1 / 0;
        for (const Op of op) {
          if (Op.key === pp.key || !qo(pp, Op) || !Zp(Op)) continue;
          const op = jo(pp.rect, Op.rect, gp);
          null !== op && op < zp && (Tp = Op, zp = op)
        }
        return Tp
      },
      io = (pp, op, gp) => {
        const Zp = Co(pp, op, gp, (() => !0));
        if (!Zp || Io(gp) || null === pp.scrollGroup || Zp.scrollGroup === pp.scrollGroup) return Zp;
        const Tp = Co(pp, op, gp, (op => 0 === bo(pp.rect, op.rect, gp).gap));
        return null !== Tp && void 0 !== Tp ? Tp : Zp
      },
      Uo = (pp, op, gp) => {
        let Zp = null,
          Tp = 1 / 0;
        for (const zp of op) {
          if (!zp.visible || gp && !gp(zp)) continue;
          const op = ao(zp.rect),
            Op = Math.hypot(op.x - pp.x, op.y - pp.y);
          Op < Tp && (Zp = zp, Tp = Op)
        }
        return Zp
      },
      ro = pp => {
        const {
          rect: op,
          clip: gp
        } = pp;
        if (!gp) return op;
        const Zp = Math.max(op.left, gp.left),
          Tp = Math.max(op.top, gp.top);
        return {
          left: Zp,
          top: Tp,
          width: Math.min(op.left + op.width, gp.left + gp.width) - Zp,
          height: Math.min(op.top + op.height, gp.top + gp.height) - Tp
        }
      },
      Vo = (pp, op) => op.x >= pp.left && op.x < pp.left + pp.width && op.y >= pp.top && op.y < pp.top + pp.height,
      vo = (pp, op) => {
        let gp = null,
          Zp = 1 / 0;
        for (const Tp of op) {
          const op = ro(Tp);
          (Tp.visible || Tp.clip) && Vo(op, pp) && (op.width * op.height < Zp && (gp = Tp, Zp = op.width * op.height))
        }
        return gp
      },
      So = pp => {
        let op = null;
        for (const gp of pp) {
          if (!gp.visible) continue;
          if (!op) {
            op = gp;
            continue
          }
          const pp = Math.min(op.rect.height, gp.rect.height) / 2,
            Zp = gp.rect.top - op.rect.top;
          (Zp < -pp || Math.abs(Zp) <= pp && gp.rect.left < op.rect.left) && (op = gp)
        }
        return op
      },
      Ro = (pp, op, gp, Zp, Tp) => {
        const zp = Tp % op,
          Op = Math.floor(Tp / op);
        return {
          left: pp.left + zp * gp,
          top: pp.top + Op * Zp,
          width: pp.width,
          height: pp.height
        }
      },
      Fo = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Ao = ".LazyLoadedItemWrapper",
      yo = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      so = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Jo = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Lo = pp => pp.hasAttribute("data-inven-idx") ? "slot" : pp.hasAttribute("data-recipe-key") ? "recipe" : pp.hasAttribute("data-craft-ingredient") || (0, Np.s)(pp) ? "info" : (0, Qp.P)(pp) ? "textField" : "button",
      ko = (pp, op) => "slot" === op ? Number(pp.getAttribute("data-inven-idx")) : null,
      Mo = pp => pp.matches(Ao) ? pp.querySelector(yo) : pp,
      no = pp => {
        var op, gp;
        return {
          element: pp,
          recipe: null !== (op = pp && (null === (gp = Mo(pp)) || void 0 === gp ? void 0 : gp.getAttribute("data-recipe-key"))) && void 0 !== op ? op : null
        }
      },
      Xo = pp => {
        const op = Mo(pp);
        if (!op) return {
          kind: "pending",
          idx: null
        };
        const gp = Lo(op);
        return {
          kind: gp,
          idx: ko(op, gp)
        }
      },
      mo = pp => {
        const op = [];
        for (const [gp, Zp] of so) {
          pp.matches(Zp) && op.push([gp, pp]);
          for (const Tp of pp.querySelectorAll(Zp)) op.push([gp, Tp])
        }
        return op
      },
      Wo = (pp, op) => {
        for (const [gp, Zp] of pp)
          if (Zp.contains(op)) return gp;
        return "other"
      },
      co = (pp, op, gp, Zp, Tp, zp, Op, Dp) => {
        var ap;
        const Bp = pp.children,
          Ip = To(Bp[0].getBoundingClientRect()),
          lp = [{
            element: Bp[0],
            rect: Ip
          }];
        if (zp.push(lp[0]), 0 === Ip.width || 0 === Ip.height) return;
        let bp = 1;
        for (; bp < Bp.length && Math.abs(Bp[bp].getBoundingClientRect().top - Ip.top) < 1;) bp++;
        const jp = pp => {
            const op = {
              element: Bp[pp],
              rect: To(Bp[pp].getBoundingClientRect())
            };
            return zp.push(op), lp.push(op), op.rect
          },
          qp = bp > 1 ? jp(1).left - Ip.left : Ip.width,
          Cp = Bp.length > bp ? jp(bp).top - Ip.top : Ip.height,
          ip = Op.find(pp, op);
        let Up = null;
        if (ip) {
          var rp;
          const {
            container: pp,
            box: op
          } = ip;
          Up = null !== (rp = Dp.get(pp)) && void 0 !== rp ? rp : null, Up || (Up = {
            top: pp.scrollTop,
            left: pp.scrollLeft,
            box: op,
            viewport: Zp,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Dp.set(pp, Up)), Up.probes.push(...lp)
        }
        const dp = Tp.length;
        for (let Rp = 0; Rp < Bp.length; Rp++) {
          var Vp, vp, Sp;
          const pp = Bp[Rp],
            op = Ro(Ip, bp, qp, Cp, Rp),
            zp = pp.firstElementChild ? pp.querySelector(yo) : null,
            Op = zp ? Lo(zp) : "pending";
          Tp.push({
            key: Zo(pp),
            rect: op,
            panel: gp,
            scrollGroup: null !== (Vp = null === ip || void 0 === ip ? void 0 : ip.group) && void 0 !== Vp ? Vp : null,
            visible: Do(op, Zp, null === ip || void 0 === ip ? void 0 : ip.box),
            clip: null !== (vp = null === ip || void 0 === ip ? void 0 : ip.box) && void 0 !== vp ? vp : null,
            element: pp,
            kind: Op,
            idx: zp ? ko(zp, Op) : null,
            scrollContainer: null !== (Sp = null === ip || void 0 === ip ? void 0 : ip.container) && void 0 !== Sp ? Sp : null
          })
        }
        null === (ap = Up) || void 0 === ap || ap.targets.push(...Tp.slice(dp))
      },
      Go = pp => pp instanceof Element && null !== pp.closest(Ao),
      wo = pp => null !== pp.scrollContainer && Go(pp.element);
    class Po {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(pp, op, gp, Zp) {
        this.latched = {
          source: pp,
          focusKey: op,
          sinceMs: gp,
          hold: {
            id: ++this.presses,
            holdMs: Zp
          }
        }
      }
      update(pp, op, gp) {
        const Zp = this.latched;
        return Zp ? pp && op === Zp.focusKey ? gp - Zp.sinceMs < Zp.hold.holdMs ? null : (this.latched = null, Zp.source) : (this.latched = null, null) : null
      }
      getHold() {
        var pp, op;
        return null !== (pp = null === (op = this.latched) || void 0 === op ? void 0 : op.hold) && void 0 !== pp ? pp : null
      }
      reset() {
        this.latched = null
      }
    }
    var Ho = gp(11614);
    const uo = {
        kind: "none"
      },
      Yo = pp => ({
        x: pp.clientX,
        y: pp.clientY
      }),
      xo = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Qo {
      constructor() {
        this.hovered = uo, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(pp, op, gp, Zp, Tp) {
        const zp = null !== op ? {
            kind: "slot",
            idx: op
          } : gp ? {
            kind: "element",
            element: gp
          } : uo,
          Op = `${Tp}|${Math.round(Zp.clientX)},${Math.round(Zp.clientY)}`,
          Dp = (ap = this.hovered, Bp = zp, "slot" === ap.kind && "slot" === Bp.kind ? ap.idx === Bp.idx : "element" === ap.kind && "element" === Bp.kind ? ap.element === Bp.element : ap.kind === Bp.kind);
        var ap, Bp;
        if (Dp && Op === this.signature) return;
        const Ip = !Dp || Tp !== this.holding || "" === this.signature;
        this.signature = Op, this.holding = Tp, this.lastPoint = Zp;
        const lp = this.hovered;
        if (this.hovered = zp, "slot" === zp.kind) return this.leaveElement(lp, null, Zp), void(Ip ? pp.hover(zp.idx, Zp) : pp.moveTo(Zp));
        if (Dp) return void("element" === zp.kind ? (0, Qp.s)(zp.element, zp.element, Yo(Zp)) : pp.hover(null, Zp));
        pp.hover(null, Zp);
        const bp = "element" === zp.kind ? zp.element : null;
        "element" === lp.kind ? (0, Qp.s)(lp.element, bp, Yo(Zp)) : bp && (0, Qp.s)(null, bp, Yo(Zp))
      }
      invalidate() {
        this.signature = ""
      }
      clear(pp) {
        const op = this.hovered;
        this.hovered = uo, this.signature = "", "none" !== op.kind && (this.leaveElement(op, null, this.lastPoint), pp && "slot" === op.kind && pp.hover(null, this.lastPoint))
      }
      leaveElement(pp, op, gp) {
        "element" === pp.kind && (0, Qp.s)(pp.element, op, Yo(gp))
      }
    }
    class Eo {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(pp, op) {
        Rp(pp) && (this.lastTiltedMs = op)
      }
      allowsClick(pp) {
        return pp - this.lastTiltedMs > 150
      }
    }
    class ho {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(pp) {
        return 0 !== (0, qp.i)(pp, .2).y
      }
      step(pp, op, gp) {
        pp !== this.container && (this.container = pp, this.remainder = 0);
        const Zp = Fp(op, gp).y;
        if (0 === Zp) return this.remainder = 0, !1;
        const Tp = this.remainder + Zp,
          zp = Math.trunc(Tp);
        if (this.remainder = Tp - zp, 0 === zp) return !1;
        const Op = pp.scrollTop;
        return pp.scrollTop = Op + zp, pp.scrollTop !== Op
      }
      current() {
        var pp;
        return null !== (pp = this.container) && void 0 !== pp && pp.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var to = gp(11618);
    const eo = "[data-pad-inventory-default]",
      fo = ".HotBarGameItemsContainer .InvenItem.Selected",
      Ko = {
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
      No = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      pg = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      og = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      gg = [...pg, ...og],
      Zg = () => {
        return pp = (0, Ip.i)("inventory"), !gg.map(Ip.i).includes(pp) && !(0, qp.C)(pp);
        var pp
      },
      Tg = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      zg = (pp, op) => {
        const gp = !(null === op || void 0 === op || !op.isHolding());
        return function(pp, op) {
          const gp = pp.find((pp => pp.visible && op(pp)));
          if (gp) return gp;
          for (var Zp = arguments.length, Tp = new Array(Zp > 2 ? Zp - 2 : 0), zp = 2; zp < Zp; zp++) Tp[zp - 2] = arguments[zp];
          for (const Op of Tp) {
            const op = So(pp.filter(Op));
            if (op) return op
          }
          return So(pp)
        }(pp, (pp => {
          const {
            element: op
          } = pp;
          return op.matches(eo) || null !== op.querySelector(eo) || op.matches(fo)
        }), (pp => "slot" === pp.kind ? gp || null !== pp.idx && !(null === op || void 0 === op || !op.hasItemAt(pp.idx)) : "recipe" === pp.kind || "pending" === pp.kind), (pp => "slot" === pp.kind || "button" === pp.kind))
      };
    class Og {
      constructor() {
        this.set = null, this.observer = new MutationObserver((pp => {
          pp.some((pp => !Go(pp.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = pp => {
          this.scrolled(pp.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const pp = [],
              op = [];
            let gp = !1;
            const Zp = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Tp = new Map,
              zp = new po(op);
            for (const lp of document.querySelectorAll(Fo)) {
              const Ip = mo(lp);
              gp ||= null !== lp.querySelector(".CreativeCategoryTab");
              for (const gp of lp.querySelectorAll(`${Ao}:first-child`)) {
                const Op = gp.parentElement;
                co(Op, lp, Wo(Ip, Op), Zp, pp, op, zp, Tp)
              }
              for (const gp of lp.querySelectorAll(yo)) {
                var Op, Dp, ap, Bp;
                if (gp.closest(Ao) || gp.closest("[data-pad-ignore]")) continue;
                const bp = null === (Op = gp.parentElement) || void 0 === Op ? void 0 : Op.closest(yo);
                if (bp && lp.contains(bp)) continue;
                const jp = Lo(gp),
                  qp = ko(gp, jp);
                if (-1 === qp) continue;
                const Cp = To(gp.getBoundingClientRect());
                op.push({
                  element: gp,
                  rect: Cp
                });
                const ip = zp.findForParent(gp.parentElement, lp),
                  Up = ip && !Tp.has(ip.container) ? ip : null;
                (Up ? zo(Cp) : Oo(Cp, Zp)) && pp.push({
                  key: Zo(gp),
                  rect: Cp,
                  panel: Wo(Ip, gp),
                  scrollGroup: null !== (Dp = null === Up || void 0 === Up ? void 0 : Up.group) && void 0 !== Dp ? Dp : null,
                  visible: Do(Cp, Zp, null === Up || void 0 === Up ? void 0 : Up.box),
                  clip: null !== (ap = null === Up || void 0 === Up ? void 0 : Up.box) && void 0 !== ap ? ap : null,
                  element: gp,
                  kind: jp,
                  idx: qp,
                  scrollContainer: null !== (Bp = null === Up || void 0 === Up ? void 0 : Up.container) && void 0 !== Bp ? Bp : null
                })
              }
            }
            for (const [lp, bp] of Tp) bp.holdsOthers = op.some((pp => pp.element !== lp && lp.contains(pp.element) && !pp.element.closest(Ao)));
            const Ip = new Map;
            for (const lp of pp) Ip.set(lp.element, lp);
            return {
              targets: pp,
              byElement: Ip,
              hasCategories: gp,
              probes: op,
              scrollers: Tp
            }
          })(), this.observer.disconnect();
          for (const pp of document.querySelectorAll(Fo)) this.observer.observe(pp, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(pp) {
        !this.set || pp instanceof Element && ((pp, op) => {
          const gp = pp.scrollers.get(op);
          if (!gp || gp.holdsOthers || op.scrollLeft !== gp.left) return !1;
          const Zp = op.scrollTop - gp.top;
          if (0 === Zp) return !0;
          gp.top = op.scrollTop;
          for (const Tp of gp.probes) Tp.rect.top -= Zp;
          for (const Tp of gp.targets) Tp.rect.top -= Zp, Tp.visible = Do(Tp.rect, gp.viewport, gp.box);
          return !0
        })(this.set, pp) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((pp => {
          return op = pp.rect, gp = pp.element.getBoundingClientRect(), !(op.left === gp.left && op.top === gp.top && op.width === gp.width && op.height === gp.height);
          var op, gp
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Dg = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(qp.z.map((pp => [pp, (0, Cp.b)(qp.B)]))), this.stickRepeat = new qp.c((0, Cp.b)(qp.ab)), this.pageUpTimer = (0, Cp.b)(qp.Z), this.pageDownTimer = (0, Cp.b)(qp.Z), this.stickGate = new vp, this.pointer = null, this.activePress = null, this.dropLatch = new Po, this.scroller = new ho, this.scrollStickClick = new Eo, this.hover = new Qo, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Yp, this.targets = new Og, this.hasCategories = !1, this.wasShowing = !1, this.state = Ho.b, this.isActive = () => (0, Kp.d)(), this.isShowing = () => "inventory" === lp.b.getActiveConsumerName() && (0, jp.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Kp.c)()), (0, Kp.d)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var pp;
            this.reopenSlotIdx = null !== (pp = this.focused ? Xo(this.focused).idx : null) && void 0 !== pp ? pp : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Kp.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = pp => {
            (0, Dp.unstable_batchedUpdates)((() => {
              this.frame(pp)
            }))
          }, this.shouldBlockRealPointer = pp => pp.isTrusted && !(0, Up.o)(pp) && this.isShowing(), this.noteRealPointer = pp => {
            pp instanceof MouseEvent && pp.isTrusted && !(0, Up.o)(pp) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = pp.clientX, this.lastRealPointer.y = pp.clientY)
          }, this.wakePressActs = pp => {
            var op;
            return pp === (0, Ip.i)("inventoryClose") ? !(null !== (op = (0, Kp.c)()) && void 0 !== op && op.isHolding()) : !(pp !== (0, Ip.i)("inventory") || !Zg()) || ((0, qp.C)(pp) ? this.isNavButton(pp) : og.some((op => (0, Ip.i)(op) === pp)))
          }
        }
        frame(pp) {
          var op, gp, Zp, Tp, zp;
          const Op = (0, Kp.c)();
          if (!(0, jp.i)()) return void(this.wasShowing && (this.endInteraction(Op), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), pp.wokeDevice && this.focusWakePointer(!(null === Op || void 0 === Op || !Op.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, bp.j)().inventoryNavigation || this.pointer || this.engagePointer();
          const Dp = performance.now();
          this.handleNavigation(pp, Dp), this.handlePanels(pp), this.handlePaging(pp, Dp), this.handleScroll(pp), this.handleButtons(pp, Dp, Op), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const ap = this.ensureFocus(),
            Bp = this.focusContext(Op);
          this.ring.show(ap);
          const lp = "slot" === Bp.kind ? Bp.idx : null,
            qp = null !== (op = null === (gp = Bp.actionElement) || void 0 === gp ? void 0 : gp.querySelector(".DoCraftItem")) && void 0 !== op ? op : Bp.actionElement;
          this.pointer ? (this.hover.sync(Op, lp, qp, ((pp, op) => {
            const gp = op ? xo() : 0;
            return {
              clientX: pp.x - gp,
              clientY: pp.y - gp
            }
          })(this.pointer, Bp.holding), Bp.holding), hp.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: pp.isHeld((0, Ip.i)("inventoryPrimary"))
          })) : ap && this.focused && this.hover.sync(Op, lp, qp, ((pp, op) => {
            if (!op) return {
              clientX: pp.left + pp.width - 10,
              clientY: pp.top + pp.height / 2 - 10
            };
            const gp = xo();
            return {
              clientX: pp.left + pp.width / 2 - gp,
              clientY: pp.top + pp.height / 2 - gp
            }
          })(ap, Bp.holding), Bp.holding), this.publishState({
            showing: !0,
            kind: Bp.kind,
            holding: Bp.holding,
            slotHasItem: Bp.slotHasItem,
            pressHints: null !== (Zp = null === (Tp = Bp.press) || void 0 === Tp ? void 0 : Tp.hints) && void 0 !== Zp ? Zp : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && wo(this.focusTarget),
            openButtonCloses: Zg(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Bp.kind && !(null === (zp = Bp.actionElement) || void 0 === zp || !zp.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(pp) {
          var op;
          const gp = (0, jp.b)();
          if (!gp) return;
          this.targets.revalidate();
          const Zp = this.getTargets().targets;
          this.setFocus(null !== (op = vo(gp, Zp)) && void 0 !== op ? op : pp ? Uo(gp, Zp, (pp => {
            let {
              rect: op
            } = pp;
            const Zp = Math.max(op.left - gp.x, 0, gp.x - (op.left + op.width)),
              Tp = Math.max(op.top - gp.y, 0, gp.y - (op.top + op.height));
            return Math.hypot(Zp, Tp) <= Math.min(op.width, op.height) / 2
          })) : null, !1), "cursor" === (0, bp.j)().inventoryNavigation && (this.pointer = {
            x: gp.x,
            y: gp.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const pp = this.lastRealPointer;
          if (!pp || "keyboardMouse" !== ap.b.get("activeInputDevice")) return;
          const op = document.elementFromPoint(pp.x, pp.y);
          op && (0, Qp.s)(null, op, pp)
        }
        endInteraction(pp) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const op of this.dpadTimers.values()) op.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(pp), this.ring.hide(), this.releasePointer(), this.publishState(Ho.b)
        }
        getTargets() {
          const pp = this.targets.get();
          return this.hasCategories = pp.hasCategories, pp
        }
        currentTarget() {
          var pp;
          return this.focused && null !== (pp = this.getTargets().byElement.get(this.focused)) && void 0 !== pp ? pp : null
        }
        readFocusRect() {
          const pp = this.focused;
          if (null === pp || void 0 === pp || !pp.isConnected || !pp.closest(Fo)) return null;
          const op = pp.getBoundingClientRect();
          return op.width > 0 && op.height > 0 ? {
            left: op.left,
            top: op.top,
            width: op.width,
            height: op.height
          } : null
        }
        ensureFocus() {
          const pp = this.readFocusRect();
          if (pp || this.pointer) return pp;
          const {
            targets: op,
            byElement: gp
          } = this.getTargets();
          let Zp = null,
            Tp = !1;
          if (this.lastRect) Zp = Uo(ao(this.lastRect), op);
          else {
            var zp, Op;
            const pp = ((pp, op) => {
                const gp = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return gp ? zg(pp.filter((pp => gp.contains(pp.element))), op) : null
              })(op, (0, Kp.c)()),
              Dp = op.find((pp => null !== pp.idx && pp.idx === this.reopenSlotIdx)),
              ap = document.querySelector(fo);
            Tp = null !== pp || void 0 !== Dp, Zp = null !== (zp = null !== (Op = null !== pp && void 0 !== pp ? pp : Dp) && void 0 !== Op ? Op : ap && gp.get(ap)) && void 0 !== zp ? zp : So(op)
          }
          return this.setFocus(Zp, Tp), this.lastRect
        }
        setFocus(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          pp && (this.focused = pp.element, this.focusTarget = pp, this.panelMemory.set(pp.panel, pp.element), op && pp.scrollContainer && ((pp, op) => {
            const gp = pp.getBoundingClientRect(),
              Zp = Xp(op),
              Tp = op.scrollTop;
            return gp.top < Zp.top ? op.scrollTop -= Zp.top - gp.top : gp.bottom > Zp.bottom && (op.scrollTop += gp.bottom - Zp.bottom), op.scrollTop !== Tp
          })(pp.element, pp.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, bp.j)().inventoryNavigation) {
              if (this.lastRect) {
                const pp = ao(this.lastRect);
                this.pointer = {
                  x: pp.x,
                  y: pp.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const pp = this.lastRect ? ao(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: pp.x,
            y: pp.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, hp.hide()
        }
        hoverAtPointer() {
          var pp;
          const op = vo(this.pointer, this.getTargets().targets);
          this.focusTarget = op, (null === op || void 0 === op ? void 0 : op.element) !== this.focused && (this.focused = null !== (pp = null === op || void 0 === op ? void 0 : op.element) && void 0 !== pp ? pp : null, op && (this.panelMemory.set(op.panel, op.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(pp, op) {
          const gp = this.focusTarget,
            Zp = gp && (0, bp.j)().cursorMagnetism ? ao(ro(gp)) : null;
          this.pointer = Sp(this.pointer, {
            stick: pp.leftStick,
            moveDeadzone: (0, bp.j)().moveDeadzone,
            dpad: op,
            dtMs: pp.dtMs,
            cursorSpeedPercent: (0, bp.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Zp
            }
          })
        }
        move(pp) {
          this.targets.revalidate();
          const op = this.currentTarget();
          op && this.setFocus(io(op, this.getTargets().targets, pp))
        }
        step(pp) {
          const op = this.pointer;
          if (op && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((pp, op, gp) => {
            var Zp;
            const Tp = {
              key: "",
              rect: {
                left: pp.x,
                top: pp.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Zp = io(Tp, op, gp)) && void 0 !== Zp ? Zp : Uo(pp, op)
          })(op, this.getTargets().targets, pp));
          this.move(pp)
        }
        isNavButton(pp) {
          return !pg.some((op => (0, Ip.i)(op) === pp)) && !(pp === (0, Ip.i)("inventory") && Zg())
        }
        handleNavigation(pp, op) {
          const gp = (0, bp.j)().inventoryNavigation,
            Zp = {
              x: 0,
              y: 0
            };
          let Tp = null;
          for (const ap of qp.z) {
            const zp = this.isNavButton(ap) && pp.isHeld(ap);
            zp && (Zp.x += Ko[ap].x, Zp.y += Ko[ap].y), this.dpadTimers.get(ap).update(zp, op) && "cursor" !== gp && (Tp ??= ap)
          }
          const zp = this.stickGate.update(pp.leftStick, (0, bp.j)().moveDeadzone);
          if (Tp && (this.step(Tp), this.stickGate.lock()), "slot" !== gp) {
            const op = ((pp, op, gp, Zp) => "hybrid" !== pp ? "cursor" === pp : !Zp && (op || gp))(gp, null !== this.pointer, zp, null !== Tp);
            return op && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(pp, "cursor" === gp ? Zp : {
              x: 0,
              y: 0
            }))
          }
          const Op = (0, qp.i)(pp.leftStick, (0, bp.j)().moveDeadzone),
            Dp = this.stickRepeat.update(zp ? (0, qp.db)(Op) : null, op);
          Dp && this.move(Dp)
        }
        applyCategoryPlace() {
          const pp = this.placeAfterCategory;
          if (!pp) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const op = Uo(ao(pp.rect), this.getTargets().targets, (op => op.scrollGroup === pp.scrollGroup));
          this.setFocus(op, !1)
        }
        applyFocusRequest() {
          const pp = (0, Kp.p)();
          pp && (this.targets.invalidate(), this.setFocus((0, Kp.b)(this.getTargets().targets, pp)))
        }
        handlePanels(pp) {
          var op, gp, Zp;
          const Tp = pp.wasPressed((0, Ip.i)("inventoryPanelPrevious")),
            zp = pp.wasPressed((0, Ip.i)("inventoryPanelNext"));
          if (!Tp && !zp) return;
          const {
            targets: Op
          } = this.getTargets(), Dp = (ap = ((pp, op) => {
            const gp = [];
            for (const Tp of pp) Tp.visible && !gp.includes(Tp.panel) && gp.push(Tp.panel);
            const Zp = pp => {
              const Zp = op.indexOf(pp);
              return -1 === Zp ? op.length + gp.indexOf(pp) : Zp
            };
            return gp.sort(((pp, op) => Zp(pp) - Zp(op)))
          })(Op, Jo), Bp = null !== (op = null === (gp = this.focusTarget) || void 0 === gp ? void 0 : gp.panel) && void 0 !== op ? op : null, lp = zp ? 1 : -1, 0 === ap.length ? null : ap[Bo(null === Bp ? -1 : ap.indexOf(Bp), ap.length, lp)]);
          var ap, Bp, lp;
          if (null === Dp) return;
          const bp = this.panelMemory.get(Dp),
            jp = Op.filter((pp => pp.panel === Dp)),
            qp = null !== (Zp = jp.find((pp => pp.element === bp && pp.visible))) && void 0 !== Zp ? Zp : zg(jp, (0, Kp.c)());
          this.setFocus(qp)
        }
        handlePaging(pp, op) {
          const gp = (0, Ip.i)("menuPageUp"),
            Zp = (0, Ip.i)("menuPageDown"),
            Tp = this.pageUpTimer.update(pp.isHeld(gp), op),
            zp = this.pageDownTimer.update(pp.isHeld(Zp), op);
          if (!Tp && !zp) return;
          const Op = zp ? 1 : -1;
          if (!pp.wasPressed(zp ? Zp : gp) && this.hasCategories) return;
          if ((pp => {
              const op = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === op.length) return !1;
              const gp = op.findIndex((pp => pp.classList.contains("Selected"))),
                Zp = op[Bo(gp, op.length, pp)];
              return (0, Qp.o)(Zp, (0, Qp.B)(Zp)), !0
            })(Op)) {
            var Dp, ap;
            this.targets.invalidate();
            const pp = null !== (Dp = null === (ap = this.focusTarget) || void 0 === ap ? void 0 : ap.scrollGroup) && void 0 !== Dp ? Dp : null,
              op = this.readFocusRect();
            return void(this.placeAfterCategory = null !== pp && op && !this.pointer ? {
              rect: op,
              scrollGroup: pp
            } : null)
          }
          const {
            targets: Bp
          } = this.getTargets(), lp = this.currentTarget(), bp = lp && wo(lp) ? lp : Bp.find((pp => wo(pp) && pp.visible));
          if (!bp) return;
          const jp = ((pp, op, gp, Zp) => {
            if (null === pp.scrollGroup) return null;
            const Tp = ao(pp.rect),
              zp = Tp.x,
              Op = Tp.y + ("Down" === gp ? Zp : -Zp);
            let Dp = null,
              ap = 1 / 0;
            for (const Bp of op) {
              if (Bp.scrollGroup !== pp.scrollGroup || Bp.key === pp.key) continue;
              const op = ao(Bp.rect);
              if ("Down" === gp ? op.y <= Tp.y : op.y >= Tp.y) continue;
              const Zp = Math.hypot(op.x - zp, op.y - Op);
              Zp < ap && (Dp = Bp, ap = Zp)
            }
            return Dp
          })(bp, Bp, Op > 0 ? "Down" : "Up", bp.scrollContainer.clientHeight);
          this.setFocus(null !== jp && void 0 !== jp ? jp : bp)
        }
        handleScroll(pp) {
          var op, gp, Zp, Tp, zp, Op;
          if (!this.scroller.isScrolling(pp.rightStick)) return void this.scroller.reset();
          const {
            targets: Dp
          } = this.getTargets(), ap = this.pointer, Bp = !ap && this.focusTarget && wo(this.focusTarget) ? this.focusTarget.scrollContainer : null, Ip = ap && (null === (op = Dp.find((pp => pp.clip && Vo(pp.clip, ap)))) || void 0 === op ? void 0 : op.scrollContainer), lp = null !== (gp = null !== (Zp = null !== (Tp = this.scroller.current()) && void 0 !== Tp ? Tp : Ip) && void 0 !== Zp ? Zp : Bp) && void 0 !== gp ? gp : null === (zp = Dp.find(wo)) || void 0 === zp ? void 0 : zp.scrollContainer;
          if (!lp || !this.scroller.step(lp, pp.rightStick, pp.dtMs)) return;
          this.targets.scrolled(lp);
          const bp = ap || (null === (Op = this.focusTarget) || void 0 === Op ? void 0 : Op.scrollContainer) !== lp ? null : this.readFocusRect();
          if (!bp) return;
          const jp = Xp(lp),
            qp = ao(bp);
          if (qp.y < jp.top || qp.y > jp.bottom) {
            const pp = this.focusTarget.scrollGroup,
              op = Uo(qp, this.getTargets().targets, (op => op.scrollGroup === pp));
            this.setFocus(op, !1)
          }
        }
        focusContext(pp) {
          const {
            kind: op,
            idx: gp
          } = this.focused ? Xo(this.focused) : {
            kind: null,
            idx: null
          }, Zp = this.focused ? Mo(this.focused) : null, Tp = Zp ? (0, to.d)(Zp) : null;
          return {
            kind: op,
            idx: gp,
            actionElement: Zp,
            press: Tp,
            hasPress: null !== Tp,
            hasBack: !(null === Tp || void 0 === Tp || !Tp.back),
            holding: pp.isHolding(),
            slotHasItem: null !== gp && pp.hasItemAt(gp)
          }
        }
        handleButtons(pp, op, gp) {
          var Zp, Tp;
          if (!this.activePress || pp.isHeld(this.activePress.button) && (Zp = this.activePress.target, Tp = this.focused, null !== Zp.recipe ? no(Tp).recipe === Zp.recipe : Tp === Zp.element) || this.releasePress(), this.scrollStickClick.update(pp.rightStick, op), !this.handleHotbarPick(pp, gp)) {
            for (const [Zp, Tp] of No) {
              const zp = (0, Ip.i)(Tp);
              if (!pp.wasPressed(zp) || "openButton" === Zp && !Zg()) continue;
              if ("RS" === zp && !this.scrollStickClick.allowsClick(op)) continue;
              const Op = this.focusContext(gp),
                Dp = ep(Zp, Op);
              Dp && this.runIntent(Dp, Op, zp, gp)
            }
            this.handleDrop(pp, op, gp)
          }
        }
        handleHotbarPick(pp, op) {
          const gp = this.hotbarPick;
          if (!gp) return !1;
          const Zp = pp.wasPressed((0, Ip.i)("inventoryPrimary")) || pp.wasPressed((0, Ip.i)("inventoryHotbarSwap"));
          if (!Zp && !pp.wasPressed((0, Ip.i)("inventoryClose")) && !op.isHolding()) return !(pp.wasPressed((0, Ip.i)("inventory")) && Zg());
          const Tp = this.focusTarget;
          Zp && "hotbar" === (null === Tp || void 0 === Tp ? void 0 : Tp.panel) && null !== Tp.idx && Tp.idx !== gp.idx && (op.swapWithHotbar(Tp.idx, gp.idx), this.afterAction()), this.hotbarPick = null;
          const zp = gp.element.isConnected ? this.getTargets().byElement.get(gp.element) : void 0;
          return zp && this.setFocus(zp), !0
        }
        startHotbarPick(pp) {
          var op;
          const {
            targets: gp,
            byElement: Zp
          } = this.getTargets(), Tp = document.querySelector(fo), zp = null !== (op = Tp && Zp.get(Tp)) && void 0 !== op ? op : gp.find((pp => "hotbar" === pp.panel));
          zp && this.focused && (this.hotbarPick = {
            idx: pp,
            element: this.focused
          }, this.setFocus(zp))
        }
        focusKey() {
          return this.focused ? Zo(this.focused) : null
        }
        handleDrop(pp, op, gp) {
          const Zp = (0, Ip.i)("inventoryDrop");
          if (pp.wasPressed(Zp)) {
            const pp = (Tp = this.focusContext(gp)).holding ? {
              kind: "held"
            } : "slot" === Tp.kind && Tp.slotHasItem && null !== Tp.idx ? {
              kind: "slot",
              idx: Tp.idx
            } : null;
            return void(pp && (this.dropFrom(pp, !1, gp), this.dropLatch.press(pp, this.focusKey(), op, ip.c[(0, bp.j)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Tp;
          const zp = this.dropLatch.update(pp.isHeld(Zp), this.focusKey(), op);
          zp && ((pp, op, gp) => "held" === pp.kind ? op : !op && gp(pp.idx))(zp, gp.isHolding(), gp.hasItemAt) && (this.dropFrom(zp, !0, gp), this.afterAction())
        }
        dropFrom(pp, op, gp) {
          "held" === pp.kind ? gp.dropHeld(op, this.slotPoint()) : gp.dropSlot(pp.idx, op)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (pp => {
            const op = ao(pp);
            return {
              clientX: op.x,
              clientY: op.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(pp, op, gp, Zp) {
          const Tp = op.idx,
            zp = op.actionElement;
          switch (zp && Tg.has(pp) && (0, Up.r)(zp), pp) {
            case "slotPrimary":
              Zp.primary(Tp, this.slotPoint());
              break;
            case "slotSecondary":
              Zp.secondary(Tp, this.slotPoint());
              break;
            case "slotQuickMove":
              Zp.quickMove(Tp, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Tp);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(op.press, "pressPrimary" === pp ? "primary" : "secondary", gp);
              break;
            case "click":
              (0, Qp.o)(zp, (0, Qp.B)(zp));
              break;
            case "openKeyboard":
              (0, Qp.P)(zp) && (0, Qp.O)(zp);
              break;
            case "pressBack":
              op.press.back();
              break;
            case "cancel":
              Zp.cancel();
              break;
            case "close":
              return this.releasePress(), void Zp.close()
          }
          this.afterAction()
        }
        startPress(pp, op, gp) {
          this.releasePress(), pp.press(op) && (this.activePress = {
            handlers: pp,
            button: gp,
            target: no(this.focused)
          })
        }
        releasePress() {
          var pp, op, gp;
          null === (pp = this.activePress) || void 0 === pp || null === (op = (gp = pp.handlers).release) || void 0 === op || op.call(gp), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(pp) {
          ((pp, op) => {
            var gp, Zp, Tp, zp, Op, Dp;
            return pp.showing === op.showing && pp.kind === op.kind && pp.holding === op.holding && pp.slotHasItem === op.slotHasItem && (null === (gp = pp.pressHints) || void 0 === gp ? void 0 : gp.primary) === (null === (Zp = op.pressHints) || void 0 === Zp ? void 0 : Zp.primary) && (null === (Tp = pp.pressHints) || void 0 === Tp ? void 0 : Tp.secondary) === (null === (zp = op.pressHints) || void 0 === zp ? void 0 : zp.secondary) && (null === (Op = pp.pressHints) || void 0 === Op ? void 0 : Op.back) === (null === (Dp = op.pressHints) || void 0 === Dp ? void 0 : Dp.back) && pp.hasCategories === op.hasCategories && pp.hasList === op.hasList && pp.openButtonCloses === op.openButtonCloses && pp.steppingSlots === op.steppingSlots && pp.hotbarPicking === op.hotbarPicking && pp.quickMoveToHotbar === op.quickMoveToHotbar && pp.dropStackHold === op.dropStackHold
          })(pp, this.state) || (this.state = pp, Bp.e.Zl(Ho.c, pp))
        }
      },
      ag = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Bg = gp(11625),
      Ig = gp(432),
      lg = gp(2147),
      bg = gp(1401),
      jg = gp(1415),
      qg = gp(1407),
      Cg = gp(2637),
      ig = gp(11634),
      Ug = gp(4273),
      rg = gp(11103);
    const dg = "[data-pad-secondary]",
      Vg = pp => pp instanceof HTMLElement && (0, Np.q)(pp) && !(0, Np.s)(pp),
      vg = pp => {
        const op = pp.querySelector(dg);
        if (op && Vg(op)) return op;
        for (const Tp of null !== (gp = null === (Zp = pp.parentElement) || void 0 === Zp ? void 0 : Zp.children) && void 0 !== gp ? gp : []) {
          var gp, Zp;
          if (Tp !== pp && Tp.matches(dg) && Vg(Tp)) return Tp
        }
        return null
      },
      Sg = (pp, op, gp, Zp) => Math.max(0, Math.max(pp, gp) - Math.min(op, Zp)),
      Rg = (pp, op, gp, Zp) => Math.max(0, Math.min(op, Zp) - Math.max(pp, gp)),
      Fg = (pp, op, gp) => {
        const Zp = (pp.left + pp.right) / 2,
          Tp = (pp.top + pp.bottom) / 2,
          zp = (op.left + op.right) / 2,
          Op = (op.top + op.bottom) / 2;
        if ("Left" === gp || "Right" === gp) {
          const Dp = "Right" === gp ? 1 : -1;
          return {
            forwardGap: "Right" === gp ? op.left - pp.right : pp.left - op.right,
            centreForward: (zp - Zp) * Dp,
            sidewaysGap: Sg(pp.top, pp.bottom, op.top, op.bottom),
            sidewaysOverlap: Rg(pp.top, pp.bottom, op.top, op.bottom),
            centreSideways: Math.abs(Op - Tp),
            startSideways: Math.abs(op.top - pp.top),
            fromSidewaysSize: pp.bottom - pp.top,
            toSidewaysSize: op.bottom - op.top,
            toLength: op.right - op.left
          }
        }
        const Dp = "Down" === gp ? 1 : -1;
        return {
          forwardGap: "Down" === gp ? op.top - pp.bottom : pp.top - op.bottom,
          centreForward: (Op - Tp) * Dp,
          sidewaysGap: Sg(pp.left, pp.right, op.left, op.right),
          sidewaysOverlap: Rg(pp.left, pp.right, op.left, op.right),
          centreSideways: Math.abs(zp - Zp),
          startSideways: Math.abs(op.left - pp.left),
          fromSidewaysSize: pp.right - pp.left,
          toSidewaysSize: op.right - op.left,
          toLength: op.bottom - op.top
        }
      },
      Ag = pp => pp.centreForward > .5 && pp.forwardGap >= -pp.toLength / 2,
      yg = pp => {
        const op = pp.sidewaysOverlap > 0 ? 0 : 2 * pp.fromSidewaysSize,
          gp = pp.fromSidewaysSize > 1.5 * pp.toSidewaysSize ? pp.startSideways : pp.centreSideways;
        return Math.max(0, pp.forwardGap) + 3 * pp.sidewaysGap + op + .1 * gp
      },
      sg = (pp, op) => Rg(pp.top, pp.bottom, op.top, op.bottom) > 0 || op.bottom - op.top > op.right - op.left,
      Jg = (pp, op, gp, Zp, Tp, zp) => {
        const Op = Tp ? kg(pp, op, gp, Tp) : new Set,
          Dp = ng(pp, op, gp, Op);
        return Dp < 0 && Op.size > 0 && zp ? Lg(pp, op, gp, zp) : Zp && Dp >= 0 ? Mg(pp, op, gp, Zp, Dp, Op) : Dp
      },
      Lg = (pp, op, gp, Zp) => {
        const Tp = new Set,
          zp = ng(pp, op, "Up", Tp) >= 0,
          Op = ng(pp, op, "Down", Tp) >= 0,
          Dp = new Set;
        return op.forEach(((op, gp) => {
          const Tp = op.top + op.bottom < pp.top + pp.bottom;
          Zp[gp] && !(Tp ? zp : Op) || Dp.add(gp)
        })), ng(pp, op, gp, Dp)
      },
      kg = (pp, op, gp, Zp) => {
        const Tp = new Set;
        return "Left" !== gp && "Right" !== gp || op.forEach(((op, gp) => {
          Zp[gp] && Rg(pp.top, pp.bottom, op.top, op.bottom) <= 0 && Tp.add(gp)
        })), Tp
      },
      Mg = (pp, op, gp, Zp, Tp, zp) => {
        const Op = Fg(pp, op[Tp], gp).forwardGap;
        let Dp = Tp,
          ap = Zp[Tp],
          Bp = 1 / 0;
        return op.forEach(((op, Ip) => {
          const lp = Zp[Ip];
          if (zp.has(Ip) || lp < ap || lp === ap && Dp === Tp) return;
          const bp = Fg(pp, op, gp);
          if (!Ag(bp) || bp.forwardGap < 0 || bp.forwardGap >= Op) return;
          const jp = yg(bp);
          (lp > ap || jp < Bp) && (Dp = Ip, ap = lp, Bp = jp)
        })), Dp
      },
      ng = (pp, op, gp, Zp) => {
        let Tp = -1,
          zp = 1 / 0;
        if (op.forEach(((op, Op) => {
            const Dp = ((pp, op, gp) => {
              const Zp = Fg(pp, op, gp);
              if (!Ag(Zp)) return null;
              const Tp = Math.max(0, Zp.forwardGap);
              return Zp.sidewaysOverlap <= 0 && Zp.sidewaysGap > 2 * (Tp + 1) ? null : yg(Zp)
            })(pp, op, gp);
            null !== Dp && Dp < zp && !Zp.has(Op) && (zp = Dp, Tp = Op)
          })), Tp < 0) return -1;
        const Op = op[Tp],
          Dp = Fg(pp, Op, gp).forwardGap;
        let ap = Dp,
          Bp = Tp;
        return op.forEach(((op, zp) => {
          if (zp === Tp || Zp.has(zp) || !((pp, op, gp) => {
              const Zp = "Left" === gp || "Right" === gp,
                Tp = Zp ? Rg(pp.top, pp.bottom, op.top, op.bottom) : Rg(pp.left, pp.right, op.left, op.right),
                zp = Zp ? Math.min(pp.bottom - pp.top, op.bottom - op.top) : Math.min(pp.right - pp.left, op.right - op.left);
              return Tp > 0 && Tp >= zp / 2
            })(op, Op, gp)) return;
          const Ip = Fg(pp, op, gp);
          Ag(Ip) && Ip.forwardGap + Ip.toLength <= Dp + 1 && Ip.forwardGap < ap && (ap = Ip.forwardGap, Bp = zp)
        })), Bp
      },
      Xg = (pp, op) => {
        let gp = -1,
          Zp = 1 / 0;
        return op.forEach(((op, Tp) => {
          const zp = Math.max(op.left - pp.x, 0, pp.x - op.right),
            Op = Math.max(op.top - pp.y, 0, pp.y - op.bottom),
            Dp = Math.hypot(zp, Op);
          Dp < Zp && (Zp = Dp, gp = Tp)
        })), gp
      },
      mg = (pp, op) => {
        const gp = Math.min(pp.bottom - pp.top, op.bottom - op.top) / 2;
        return Math.abs(pp.top - op.top) > gp ? pp.top - op.top : pp.left - op.left
      },
      Wg = pp => {
        let op = -1;
        for (let gp = 0; gp < pp.length; gp++)(op < 0 || mg(pp[gp], pp[op]) < 0) && (op = gp);
        return op
      };
    var cg = gp(2282),
      Gg = gp(11642),
      wg = gp(11649);
    const Pg = pp => {
        if ("death" !== pp || "inGame" !== ap.b.get("gameState") || "off" === (0, bp.j)().quickChat || null === (0, cg.c)()) return !1;
        const op = (0, Ip.i)("chat");
        return op !== (0, Ip.i)("menuConfirm") && op !== (0, Ip.i)("menuBack")
      },
      Hg = new Gg.c;
    var ug = gp(6381);
    const Yg = (pp, op, gp, Zp, Tp) => {
      var zp, Op;
      const Dp = null !== (zp = null === (Op = Eg(op)) || void 0 === Op ? void 0 : Op.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== zp ? zp : null,
        ap = pp && Dp ? new Set(pp.getEnabledCandidates(op)) : null;
      Zp === Ig.t.SETTINGS && (0, jg.g)((0, jg.t)(bg.b.stack())) ? bg.b.openPage(Zp) : (0, lg.Q)(gp, Zp, Tp), pp && ap && Dp && hg(pp, op, ap, Dp.closest("[data-pad-tabs]"))
    };
    var xg = gp(11654),
      Qg = gp(11657);
    const Eg = pp => {
        let op = null;
        for (const gp of pp.querySelectorAll("[data-pad-tabs]"))(0, Np.q)(gp) && (!op || Number(gp.dataset.padTabs) < Number(op.dataset.padTabs)) && (op = gp);
        return op
      },
      hg = (pp, op, gp, Zp) => {
        pp.focusWhenFound((() => {
          const Tp = pp.pickInitial(op);
          if (Tp && !gp.has(Tp) && (null === Zp || void 0 === Zp || !Zp.contains(Tp))) return Tp;
          const zp = ((pp, op) => {
              const gp = op => pp.getEnabledCandidates(op).filter((pp => !pp.closest("[data-pad-tabs]")));
              for (const Zp of (0, Np.g)(op)) {
                const pp = gp(Zp);
                if (pp.length > 0) return pp
              }
              return gp(op)
            })(pp, op).filter((pp => !gp.has(pp))),
            Op = Wg(zp.map((pp => pp.getBoundingClientRect())));
          return Op >= 0 ? zp[Op] : null
        }), 3e3)
      },
      tg = (pp, op, gp, Zp) => {
        var Tp;
        const zp = ((pp, op) => {
          if (0 === pp.length) return null;
          const gp = pp.findIndex((pp => "true" === pp.dataset.padSelected));
          return gp < 0 ? op > 0 ? pp[0] : pp[pp.length - 1] : pp[(gp + op + pp.length) % pp.length]
        })([...gp.querySelectorAll("[data-pad-tab]")].filter((pp => (0, Np.q)(pp) && !(0, Np.s)(pp))), Zp);
        if (!zp) return;
        const Op = null !== (Tp = null === pp || void 0 === pp ? void 0 : pp.getFocused()) && void 0 !== Tp ? Tp : null,
          Dp = !(null === Op || void 0 === Op || !Op.isConnected) && gp.contains(Op),
          ap = pp && !Dp ? new Set(pp.getEnabledCandidates(op)) : null;
        (0, Qp.d)(zp), pp && (ap ? hg(pp, op, ap, gp) : pp.setFocus(zp, {
          byUser: !0
        }))
      },
      eg = pp => {
        var op;
        const gp = Xp(null !== (op = sp(pp, "x")) && void 0 !== op ? op : pp),
          Zp = (0, Np.d)(pp).filter((pp => !(0, Np.s)(pp))),
          Tp = Zp.filter((pp => mp(pp.getBoundingClientRect(), gp)));
        return (Tp.length > 0 ? Tp : Zp).sort(((pp, op) => mg(pp.getBoundingClientRect(), op.getBoundingClientRect())))
      },
      fg = (pp, op, gp) => {
        const Zp = [...op.querySelectorAll("[data-pad-row]")].filter(Np.q),
          Tp = pp.getFocused(),
          zp = Tp ? Zp.findIndex((pp => pp.contains(Tp))) : -1;
        let Op = 0,
          Dp = gp > 0 ? 0 : Zp.length - 1;
        if (zp >= 0 && Tp) Op = Math.max(0, eg(Zp[zp]).indexOf(Tp)), Dp = zp + gp;
        else if (Tp) {
          const pp = Tp.getBoundingClientRect(),
            op = Zp.map((op => {
              const Zp = op.getBoundingClientRect();
              return gp > 0 ? Zp.top >= pp.top : Zp.bottom <= pp.bottom
            }));
          Dp = gp > 0 ? op.indexOf(!0) : op.lastIndexOf(!0)
        }
        for (let ap = Dp; ap >= 0 && ap < Zp.length; ap += gp) {
          const op = eg(Zp[ap]);
          if (op.length > 0) return void pp.setFocus(op[Math.min(Op, op.length - 1)], {
            byUser: !0
          })
        }
      },
      Kg = (pp, op, gp) => {
        var Zp, Tp;
        const zp = null !== (Zp = null === pp || void 0 === pp ? void 0 : pp.getFocused()) && void 0 !== Zp ? Zp : null,
          Op = null !== zp && void 0 !== zp && zp.closest("[data-pad-row]") ? "x" : "y",
          Dp = null !== (Tp = zp ? sp(zp, Op, op) : null) && void 0 !== Tp ? Tp : Lp(op, Op);
        if (!Dp) return;
        const ap = zp ? (0, Qp.B)(zp) : null;
        if (np(Dp, Op, gp * ("y" === Op ? Dp.clientHeight : Dp.clientWidth) * .85), !pp || !ap) return;
        const Bp = Xp(Dp),
          Ip = pp.getEnabledCandidates(op).filter((pp => Dp.contains(pp) && mp(pp.getBoundingClientRect(), Bp))),
          lp = Xg(ap, Ip.map((pp => pp.getBoundingClientRect())));
        lp >= 0 && pp.setFocus(Ip[lp], {
          scroll: !1,
          byUser: !0
        })
      };
    let Ng = null;
    const pZ = (pp, op) => {
        var gp, Zp;
        const Tp = op.querySelector("[data-pad-friends-column]"),
          zp = pp.getFocused();
        if (!Tp || !zp || !Tp.contains(zp)) return !1;
        const Op = pp.getEnabledCandidates(op).filter((pp => !Tp.contains(pp))),
          Dp = Xg((0, Qp.B)(zp), Op.map((pp => pp.getBoundingClientRect()))),
          ap = null === (gp = Ng) || void 0 === gp ? void 0 : gp.deref();
        return pp.setFocus(null !== ap && void 0 !== ap && ap.isConnected ? ap : null !== (Zp = Op[Dp]) && void 0 !== Zp ? Zp : null, {
          byUser: !0
        }), !0
      },
      oZ = pp => {
        const op = (0, Ip.i)(pp);
        return (0, qp.C)(op) || rg.r.some((pp => (0, Ip.i)(pp) === op)) ? null : op
      },
      gZ = (pp, op) => {
        const gp = oZ(op);
        return null !== gp && pp.wasPressed(gp)
      },
      ZZ = () => ((0, Bg.d)(), (0, Qg.e)("padMenuShortcut")),
      TZ = () => "inGame" === ap.b.get("gameState") && (0, ig.d)({
        lobbyLeaderboardInfo: Cg.d.get("lobbyLeaderboardInfo"),
        lobbyManage: Cg.d.get("lobbyManage")
      }),
      zZ = pp => null !== pp.closest(".Dropdown-root") || null !== pp.querySelector(".Dropdown-root.is-open"),
      OZ = pp => null !== (0, xg.c)() && "popup" !== pp.layer.kind && !Eg(pp.root) && !zZ(pp.root),
      DZ = (0, Cp.b)(qp.Z),
      aZ = (0, Cp.b)(qp.Z),
      BZ = (pp, op, gp) => {
        if (((pp, op) => {
            const gp = (0, Ip.i)("chat");
            return Pg(op) && pp.isHeld(gp) ? "hold" === Hg.update(pp.wasPressed(gp), pp.isHeld(gp), performance.now(), ip.c[(0, bp.j)().tapHoldTime].wheelMs) && (lp.b.consumeButton(gp), Bp.e.Zl(wg.l), !0) : (Hg.release(), !1)
          })(op, gp.layer.kind)) return !0;
        const Zp = gp.root;
        for (const [Op, Dp] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (op.wasPressed((0, Ip.i)(Op))) {
            const op = zZ(Zp) ? null : Eg(Zp);
            if (op) tg(pp, Zp, op, Dp);
            else if (OZ(gp)) {
              var Tp;
              const op = pp ? new Set(pp.getEnabledCandidates(Zp)) : null;
              null !== (Tp = (0, xg.c)()) && void 0 !== Tp && Tp(Dp) && pp && op && hg(pp, Zp, op, null)
            } else pp && fg(pp, Zp, Dp);
            return !0
          } for (const [Op, Dp, ap] of [
            ["menuPageUp", -1, DZ],
            ["menuPageDown", 1, aZ]
          ]) {
          const gp = (0, Ip.i)(Op);
          if (op.wasPressed(gp) && ap.reset(), ap.update(op.isHeld(gp), performance.now())) return Kg(pp, Zp, Dp), !0
        }
        const zp = "popup" === gp.layer.kind;
        if (gZ(op, "pause")) return zp || (0, lg.v)() && "menu" !== gp.layer.kind || (qg.c ? (0, ug.h)(ZZ()) : ((pp, op, gp) => {
          Yg(pp, op, gp, (0, lg.v)() ? Ig.t.SETTINGS : (0, ug.c)(), !0)
        })(pp, Zp, ZZ())), !0;
        if (gZ(op, "leaderboard")) {
          if ("home" === gp.layer.kind)(pp => {
            const op = [...pp.querySelectorAll("[data-pad-notifications]")].find(Np.q);
            op && (0, Qp.d)(op)
          })(Zp);
          else if (zp || qg.c) {
            if (!zp) {
              const op = TZ(),
                gp = op ? (0, Ug.w)() : null,
                Tp = pp && op && null === gp && (0, jg.o)(bg.b.stack()) ? new Set(pp.getEnabledCandidates(Zp)) : null;
              (0, lg.U)(ZZ(), op, gp), pp && Tp && hg(pp, Zp, Tp, null)
            }
          } else((pp, op, gp) => {
            Yg(pp, op, gp, Ig.t.LOBBY_LEADERBOARD, "inGame" === ap.b.get("gameState"))
          })(pp, Zp, ZZ());
          return !0
        }
        return !1
      },
      IZ = (pp, op, gp) => {
        if (BZ(pp, op, gp)) return !0;
        const Zp = "home" === gp.layer.kind;
        if (op.wasPressed((0, Ip.i)("menuSecondary"))) {
          const op = pp.getFocused(),
            Tp = op ? vg(op) : null;
          if (Tp) return (0, Qp.d)(Tp), !0;
          if (Zp) {
            const op = gp.root.querySelector("[data-pad-search] input");
            return op && (0, Np.r)(op, gp.root) ? (pp.setFocus(op, {
              byUser: !0
            }), (0, Qp.d)(op)) : ap.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Zp || !gZ(op, "inventory")) && (((pp, op) => {
          var gp, Zp;
          const Tp = op.querySelector("[data-pad-friends-column]");
          if (!Tp || !(0, Np.q)(Tp)) return void(0, lg.Q)((0, Qg.e)("padMenuShortcut"), Ig.t.SOCIAL);
          if (pZ(pp, op)) return;
          const zp = null !== (gp = null === (Zp = Tp.querySelector("[data-pad-friends-start]")) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : -1 / 0,
            Op = pp.getEnabledCandidates(Tp),
            Dp = Op.filter((pp => pp.getBoundingClientRect().top >= zp)),
            ap = Dp.length > 0 ? Dp : Op,
            Bp = Wg(ap.map((pp => pp.getBoundingClientRect())));
          pp.setFocus(Bp >= 0 ? ap[Bp] : null, {
            byUser: !0
          })
        })(pp, gp.root), !0)
      },
      lZ = pp => {
        var op, gp, Zp;
        const Tp = (0, Qp.F)(pp);
        if (null !== Tp) return Tp;
        const zp = (null !== (op = null !== (gp = null !== (Zp = pp.getAttribute("aria-label")) && void 0 !== Zp ? Zp : pp.getAttribute("title")) && void 0 !== gp ? gp : pp.textContent) && void 0 !== op ? op : "").replace(/\s+/g, " ").trim();
        return zp ? `${pp.tagName}:${zp.slice(0,100)}` : null
      };
    class bZ {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(pp) {
        const op = this.history.indexOf(pp);
        if (op >= 0) {
          for (const pp of this.history.splice(op + 1)) this.remembered.delete(pp);
          return !0
        }
        return this.remembered.delete(pp), this.history.push(pp), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(pp) {
        this.remembered.delete(pp);
        const op = this.history.indexOf(pp);
        op >= 0 && this.history.splice(op, 1)
      }
      remember(pp, op, gp, Zp) {
        const Tp = lZ(op),
          zp = (0, Qp.F)(op),
          Op = null !== zp && ((pp, op) => {
            let gp = 0;
            for (const Zp of pp.querySelectorAll("[data-pad-key], [href]"))
              if ((Zp.getAttribute("data-pad-key") === op || Zp.getAttribute("href") === op) && (gp++, gp > 1)) return !0;
            return !1
          })(gp, zp) ? Math.max(0, this.twins(Zp(), zp).indexOf(op)) : 0;
        this.remembered.set(pp, {
          element: new WeakRef(op),
          identity: Tp,
          ordinal: Op
        })
      }
      has(pp) {
        return this.remembered.has(pp)
      }
      recall(pp, op) {
        var gp, Zp;
        const Tp = this.remembered.get(pp);
        if (!Tp) return null;
        const zp = Tp.element.deref();
        if (zp && op.includes(zp)) return zp;
        if (null === Tp.identity) return null;
        const Op = this.twins(op, Tp.identity);
        return null !== (gp = null !== (Zp = Op[Tp.ordinal]) && void 0 !== Zp ? Zp : Op[0]) && void 0 !== gp ? gp : null
      }
      twins(pp, op) {
        return pp.filter((pp => lZ(pp) === op))
      }
    }
    var jZ = gp(11666);
    const qZ = () => {
        var pp, op;
        return null !== (pp = null === (op = (0, jZ.e)()) || void 0 === op ? void 0 : op.root) && void 0 !== pp ? pp : null
      },
      CZ = pp => pp ? {
        ...pp,
        root: qZ()
      } : null;
    let iZ = null,
      UZ = null,
      rZ = (0, bp.j)().menuNavigation,
      dZ = null;
    const VZ = new vp;
    let vZ = null;
    Bp.e.subscribe(bp.g, (() => {
      const pp = (0, bp.j)().menuNavigation;
      pp !== rZ && (rZ = pp, iZ = null, UZ = null)
    }));
    const SZ = () => {
        var pp;
        return null !== (pp = iZ) && void 0 !== pp ? pp : (0, bp.j)().menuNavigation
      },
      RZ = pp => {
        if (sZ()) {
          if (dZ = CZ(pp), "hybrid" === SZ()) return VZ.lock(), void(UZ = UZ ? null : qZ());
          iZ = "focus" === SZ() ? "cursor" : "focus"
        }
      },
      FZ = () => {
        const pp = dZ;
        return dZ = null, pp
      };
    let AZ = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const yZ = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const gp = AZ.root === pp,
          Zp = gp ? AZ.firstSeenMs : op,
          Tp = AZ.has || op - Zp > 1e3;
        return (!gp || !Tp || op - AZ.atMs > 250) && (AZ = {
          root: pp,
          firstSeenMs: Zp,
          atMs: op,
          has: (0, Np.j)(pp)
        }), AZ.has
      },
      sZ = () => {
        const pp = qZ();
        return null !== pp && yZ(pp)
      },
      JZ = () => {
        const pp = (0, jZ.e)();
        return UZ && (null === pp || void 0 === pp ? void 0 : pp.root) !== UZ && (UZ = null), (pp => {
          let {
            mode: op,
            hasLayer: gp,
            hasCandidates: Zp,
            hybridCursorEngaged: Tp
          } = pp;
          return gp ? "cursor" !== op && Zp() ? "hybrid" === op && Tp ? "cursor" : "focus" : "cursor" : null
        })({
          mode: SZ(),
          hasLayer: null !== pp,
          hasCandidates: () => null !== pp && yZ(pp.root),
          hybridCursorEngaged: null !== UZ
        })
      },
      LZ = () => "hybrid" === SZ() && sZ(),
      kZ = "pad-focused";
    var MZ = gp(6663),
      nZ = gp(9330);
    const XZ = "[data-pad-destructive]",
      mZ = `${XZ}, [data-pad-back]`,
      WZ = pp => ({
        rect: pp.getBoundingClientRect(),
        destructive: pp.matches(XZ),
        closes: null !== pp.closest("[data-pad-close-button]"),
        unavailable: pp.matches("[data-pad-unavailable]")
      }),
      cZ = pp => {
        let {
          destructive: op,
          closes: gp,
          unavailable: Zp
        } = pp;
        return op ? gp ? 2 : 3 : Zp ? 1 : 0
      },
      GZ = pp => {
        let op = -1;
        for (let gp = 0; gp < pp.length; gp++) {
          if (op < 0) {
            op = gp;
            continue
          }
          const Zp = pp[gp],
            Tp = pp[op];
          cZ(Zp) === cZ(Tp) ? mg(Zp.rect, Tp.rect) < 0 && (op = gp) : cZ(Zp) < cZ(Tp) && (op = gp)
        }
        return op
      },
      wZ = "[data-pad-tabs]",
      PZ = "[data-pad-tab]",
      HZ = (pp, op) => {
        const gp = pp.querySelector(`${PZ}[data-pad-selected='true']`);
        return gp && op.includes(gp) ? gp : null
      },
      uZ = (pp, op) => {
        let gp = op;
        for (let Zp = op.parentElement; Zp && !Zp.contains(pp); Zp = Zp.parentElement) gp = Zp;
        return gp
      };
    class YZ {
      constructor() {
        this.contentReturn = null
      }
      redirect(pp, op, gp, Zp) {
        var Tp, zp;
        const Op = pp.closest(wZ),
          Dp = op.closest(wZ);
        var ap;
        if (Dp && Dp !== Op) return Op || (this.contentReturn = new WeakRef(pp)), null !== (ap = HZ(Dp, gp)) && void 0 !== ap ? ap : op;
        if (!Op || Dp) return op;
        const Bp = uZ(pp, op),
          Ip = null === (Tp = this.contentReturn) || void 0 === Tp ? void 0 : Tp.deref();
        return Ip && Bp.contains(Ip) && gp.includes(Ip) ? Ip : null !== (zp = this.pickRegionStart(Bp, sp(op, "y", Zp), gp)) && void 0 !== zp ? zp : op
      }
      findTabContent(pp, op, gp) {
        const Zp = pp.closest(wZ);
        if (!Zp || !pp.matches(PZ) || Zp.contains(op)) return null;
        const Tp = op.closest(wZ);
        if (Tp && Number(Tp.dataset.padTabs) <= Number(Zp.dataset.padTabs)) return null;
        const zp = uZ(pp, op);
        return gp.some((pp => zp.contains(pp) && !pp.closest(mZ))) || !op.closest(mZ) ? zp : null
      }
      pickContentStart(pp, op, gp) {
        return this.contentReturn = null, this.pickRegionStart(pp, sp(pp, "y", gp), op)
      }
      pickReplacedContentStart(pp, op, gp, Zp) {
        if (!op.contains(pp)) return null;
        const Tp = uZ(op, pp),
          zp = gp.filter((pp => op.contains(pp) && !Tp.contains(pp) && !pp.closest(mZ)));
        return 0 === zp.length ? null : (this.contentReturn = null, this.pickRegionStart(op, sp(zp[0], "y", Zp), zp))
      }
      backToStrip(pp, op, gp) {
        if (pp.closest(wZ)) return null;
        const Zp = Eg(gp);
        for (const Tp of gp.querySelectorAll(wZ)) {
          if (Number(Tp.dataset.padTabs) <= 1 || Tp === Zp) continue;
          const zp = HZ(Tp, op),
            Op = zp ? uZ(pp, Tp).parentElement : null;
          if (zp && Op && Op !== gp && gp.contains(Op)) return this.contentReturn = new WeakRef(pp), zp
        }
        return null
      }
      pickRegionStart(pp, op, gp) {
        const Zp = Xp(op),
          Tp = pp => {
            const op = gp.filter((op => pp.contains(op) && !op.closest(wZ) && mp(op.getBoundingClientRect(), Zp))),
              Tp = GZ(op.map(WZ));
            return Tp >= 0 ? op[Tp] : null
          };
        for (const zp of (0, Np.g)(pp)) {
          const pp = Tp(zp);
          if (pp) return pp
        }
        for (const zp of pp.querySelectorAll(wZ)) {
          const pp = HZ(zp, gp);
          if (pp) return pp
        }
        return Tp(pp)
      }
    }
    const xZ = "[data-pad-default-focus], .Dropdown-option.is-selected",
      QZ = ".Dropdown-root.is-open > .Dropdown-menu",
      EZ = "[data-pad-no-step-in]",
      hZ = "[data-pad-tabs]",
      tZ = "[data-pad-press-area]",
      eZ = pp => {
        let op = pp;
        for (let gp = 0; op && gp <= 4; gp++, op = op.parentElement) {
          const gp = op.querySelector(".CircleInfo");
          if (gp) return op === pp || op.querySelectorAll(Np.c).length <= 1 ? gp : null;
          if (op !== pp && op.querySelectorAll(Np.c).length > 1) return null
        }
        return null
      },
      fZ = (pp, op, gp) => {
        (0, Qp.s)(pp, op, gp);
        const Zp = null !== pp && void 0 !== pp && pp.isConnected ? eZ(pp) : null,
          Tp = eZ(op);
        Zp !== Tp && (0, Qp.s)(Zp, Tp, Tp ? (0, Qp.B)(Tp) : gp, {
          leaveBelow: pp,
          enterBelow: op
        })
      },
      KZ = pp => pp.getBoundingClientRect(),
      NZ = (pp, op, gp) => {
        const Zp = new Set(gp);
        for (let Tp = pp; Tp; Tp = Tp === op ? null : Tp.parentElement)
          if (Zp.has(Tp)) return Tp;
        return null
      },
      pT = (pp, op) => !pp.root || pp.root === op || op.matches(QZ) && pp.root.contains(op);
    const oT = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new bZ, this.tabStripNav = new YZ, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Cp.b)(qp.t), this.dpadRepeats = new Map(qp.z.map((pp => [pp, (0, Cp.b)(qp.B)]))), this.stickRepeat = new qp.c((0, Cp.b)(qp.ab)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const pp = lp.b.register({
            name: "focus",
            isActive: () => (0, jp.i)() && "focus" === JZ(),
            onFrame: pp => {
              this.onFrame(pp)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: pp => (0, lp.d)(pp) || pp === (0, Ip.i)("menuConfirm") && (0, Qp.K)((0, jp.b)())
          }),
          op = (0, jZ.h)((pp => {
            const op = (0, jZ.o)(pp);
            null === pp.memoryKey && this.memory.forget(op), op === this.layerKey && (this.layerKey = null)
          }));
        let gp = -1 / 0;
        const Zp = Op.c.onFrame((pp => {
            (0, jp.i)() || pp.timestampMs - gp < 100 || (gp = pp.timestampMs, (0, jZ.e)())
          })),
          Tp = pp => {
            pp.isTrusted && pp.target instanceof Element && Op.c.getActivePad() && this.noteChosenStop(pp.target)
          };
        return document.addEventListener("click", Tp, !0), () => {
          pp(), op(), Zp(), document.removeEventListener("click", Tp, !0), this.deactivate()
        }
      }
      noteChosenStop(pp) {
        var op, gp;
        const Zp = (0, jZ.e)();
        if (!Zp || !Zp.root.contains(pp)) return;
        const Tp = null !== (op = null === (gp = pp.closest(".Dropdown-root")) || void 0 === gp ? void 0 : gp.querySelector(".Dropdown-control")) && void 0 !== op ? op : pp,
          zp = NZ(Tp, Zp.root, this.getEnabledCandidates(Zp.root));
        if (!zp) return;
        const Op = (0, jZ.o)(Zp.layer);
        Op === this.layerKey && Zp.root === this.layerRoot || this.beginLayer(Zp, Op), this.wasActive ? this.setFocus(zp, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = zp, this.lastFocusedCentre = (0, Qp.B)(zp), this.rememberFocus(zp), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
      deactivate() {
        var pp;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const pp of this.dpadRepeats.values()) pp.reset();
          this.stickRepeat.reset(), null !== (pp = this.focused) && void 0 !== pp && pp.isConnected && fZ(this.focused, null, (0, Qp.B)(this.focused)), this.notify()
        }
      }
      setFocus(pp) {
        var op;
        let {
          scroll: gp = !0,
          byUser: Zp = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Zp && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), pp === this.focused) return;
        const Tp = null !== (op = this.focused) && void 0 !== op && op.isConnected ? this.focused : null;
        if (this.focused = pp, pp) {
          gp && (pp.classList.add(kZ), pp.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Zp && ((pp, op) => {
            const gp = op.closest("[data-pad-friends-column]");
            gp && pp && !gp.contains(pp) && (Ng = new WeakRef(pp))
          })(Tp, pp);
          const op = (0, Qp.B)(pp);
          this.lastFocusedCentre = op, this.movedInLayer && this.rememberFocus(pp), fZ(Tp, pp, op), "false" === pp.getAttribute("aria-pressed") && pp.closest("[data-pad-select-on-focus]") && (0, Qp.d)(pp)
        } else Tp && fZ(Tp, null, (0, Qp.B)(Tp));
        this.notify()
      }
      rememberFocus(pp) {
        const op = this.layerRoot;
        this.layerKey && op && this.memory.remember(this.layerKey, pp, op, (() => this.getEnabledCandidates(op)))
      }
      noteCursorActivation(pp) {
        const op = (0, jZ.e)();
        if (!op || !op.root.contains(pp)) return;
        const gp = this.getEnabledCandidates(op.root),
          Zp = new Set(gp);
        let Tp = pp;
        for (; Tp && !Zp.has(Tp);) Tp = Tp === op.root ? null : Tp.parentElement;
        if (!(Tp instanceof HTMLElement)) return;
        const zp = (0, jZ.o)(op.layer);
        this.memory.enter(zp), this.memory.remember(zp, Tp, op.root, (() => gp))
      }
      notePageEnteredByCursor(pp) {
        return this.memory.enter(pp)
      }
      recallStop(pp, op) {
        return this.findRemembered(pp, op)
      }
      focusWhenFound(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: pp,
          untilMs: performance.now() + op,
          holdWhile: gp
        }
      }
      getEnabledCandidates(pp) {
        return (0, Np.d)(pp).filter((pp => !(0, Np.s)(pp)))
      }
      onFrame(pp) {
        var op;
        const gp = (0, jZ.e)();
        if (!gp) return;
        const Zp = null !== (op = this.findOpenDropdown(gp)) && void 0 !== op ? op : gp,
          Tp = performance.now(),
          zp = (0, jZ.o)(Zp.layer);
        if (zp !== this.layerKey || Zp.root !== this.layerRoot) {
          const op = this.focused;
          if (null !== this.layerKey && Zp.root === this.layerRoot && op && (0, Np.r)(op, Zp.root)) this.continueLayer(zp, op), this.wasActive || this.resume(Zp.root, Tp);
          else {
            const op = !this.wasActive && !pp.wokeDevice,
              Op = "death" === this.layerKind || op,
              Dp = this.enterLayer(Zp, zp);
            "popup" !== Zp.layer.kind || Zp !== gp || Dp ? "menu" === Zp.layer.kind && Op && "inGame" === ap.b.get("gameState") && !(0, Bg.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Tp + MZ.b) : (this.pressGuardExtends = op, this.pressGuardUntilMs = Tp + (op ? MZ.b : Op ? 500 : 250))
          }
        } else this.wasActive || this.resume(Zp.root, Tp);
        if (this.layerKind = Zp.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), pp.wokeDevice && this.focusPointedStop(Zp.root), this.validateFocus(Zp, Tp), Tp < this.pressGuardUntilMs && this.pressGuardExtends && (pp.wasPressed((0, Ip.i)("menuConfirm")) || pp.wasPressed((0, Ip.i)("menuBack"))) && (this.pressGuardUntilMs = Tp + MZ.b), Tp >= this.pressGuardUntilMs && this.handleButtons(pp, Zp)) return;
        const Op = "hybrid" === SZ();
        if (Op && (pp => {
            const op = qZ();
            return op !== vZ && (vZ = op, VZ.lock()), VZ.update(pp, (0, bp.j)().moveDeadzone)
          })(pp.leftStick)) return Dp = this.getHandoff(), dZ = CZ(Dp), UZ = qZ(), void lp.b.handOffHeldInput();
        var Dp;
        this.handleDirections(pp, Zp, Tp, !Op), this.handleScroll(pp, Zp)
      }
      findOpenDropdown(pp) {
        const op = pp.root.querySelector(QZ);
        if (!op || !(0, Np.q)(op)) return null;
        let gp = this.dropdownLayers.get(op);
        return gp || (this.dropdownLayerCounter++, gp = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: pp.layer.kind,
          getRoot: () => op,
          close: () => {
            (0, Qp.n)(op)
          },
          memoryKey: null
        }, this.dropdownLayers.set(op, gp)), {
          layer: gp,
          root: op,
          order: pp.order
        }
      }
      focusPointedStop(pp) {
        const op = (0, jp.b)(),
          gp = op ? document.elementFromPoint(op.x, op.y) : null;
        if (!gp || !pp.contains(gp)) return;
        const Zp = NZ(gp, pp, this.getEnabledCandidates(pp));
        Zp && this.setFocus(Zp, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(pp, op) {
        const gp = this.beginLayer(pp, op),
          Zp = FZ();
        return Zp && pT(Zp, pp.root) ? (this.takeOver(pp.root, Zp, this.enteredLayerAtMs), gp) : (this.restoreLayerFocus(pp.root, gp), gp)
      }
      beginLayer(pp, op) {
        return this.layerKey = op, this.layerRoot = pp.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(op)
      }
      restoreLayerFocus(pp, op) {
        const gp = op && this.layerKey ? this.findRemembered(pp, this.layerKey) : null;
        this.restoredFromMemory = null !== gp, this.setFocus(null !== gp && void 0 !== gp ? gp : this.pickInitial(pp, {
          waitForContent: !0
        }))
      }
      continueLayer(pp, op) {
        this.layerKey = pp;
        const gp = this.memory.enter(pp);
        this.restoreOnFocusLoss = gp, this.movedInLayer && !gp && this.rememberFocus(op)
      }
      resume(pp, op) {
        var gp;
        const Zp = FZ();
        Zp && pT(Zp, pp) ? this.takeOver(pp, Zp, op) : null !== (gp = this.focused) && void 0 !== gp && gp.isConnected && fZ(null, this.focused, (0, Qp.B)(this.focused))
      }
      pickPreferred(pp) {
        var op;
        return null !== (op = this.layerKey ? this.findRemembered(pp, this.layerKey) : null) && void 0 !== op ? op : this.pickInitial(pp, {
          waitForContent: !0
        })
      }
      findRemembered(pp, op) {
        return this.memory.has(op) ? this.memory.recall(op, this.getEnabledCandidates(pp)) : null
      }
      getHandoff() {
        var pp, op, gp;
        const Zp = null !== (pp = this.focused) && void 0 !== pp && pp.isConnected ? this.focused : null,
          Tp = null !== (op = this.layerRoot) && void 0 !== op && op.isConnected ? this.layerRoot : null;
        return {
          point: Zp ? (0, Qp.B)(Zp) : null !== (gp = this.lastFocusedCentre) && void 0 !== gp ? gp : this.getLayerStartPoint(Tp),
          element: Zp,
          direction: null
        }
      }
      getLayerStartPoint(pp) {
        if (!pp) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const op = this.pickInitial(pp, {
          includeDisabled: !0
        });
        return (0, Qp.B)(null !== op && void 0 !== op ? op : pp)
      }
      takeOver(pp, op, gp) {
        const {
          element: Zp,
          direction: Tp,
          point: zp
        } = op, Op = Zp instanceof HTMLElement && (0, Np.r)(Zp, pp) ? Zp : null;
        if (!Tp) {
          const op = this.focused;
          return Op ? this.setFocus(Op, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(pp, zp), void(this.focused && this.focused === op && this.focused.isConnected && fZ(null, this.focused, (0, Qp.B)(this.focused)))
        }
        if (this.dpadRepeats.get(Tp).update(!0, gp), Op) return this.setFocus(Op, {
          scroll: !1,
          byUser: !0
        }), void this.move(pp, Tp, gp, !0);
        const Dp = this.getEnabledCandidates(pp),
          ap = Dp.map(KZ),
          Bp = Jg(new DOMRect(zp.x, zp.y, 0, 0), ap, Tp),
          Ip = Bp >= 0 ? Bp : Xg(zp, ap);
        this.setFocus(Ip >= 0 ? Dp[Ip] : this.pickInitial(pp), {
          byUser: !0
        })
      }
      focusNearest(pp, op) {
        const gp = this.getEnabledCandidates(pp),
          Zp = Xg(op, gp.map(KZ));
        this.setFocus(Zp >= 0 ? gp[Zp] : this.pickInitial(pp), {
          byUser: !0
        })
      }
      pickDefault(pp) {
        let {
          includeDisabled: op = !1,
          exclude: gp = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Zp = [...pp.querySelectorAll(xZ)].filter((Zp => (null === gp || void 0 === gp || !gp.has(Zp)) && (op ? (0, Np.w)(Zp, pp) : (0, Np.r)(Zp, pp)))),
          Tp = GZ(Zp.map(WZ));
        return Tp >= 0 ? Zp[Tp] : null
      }
      pickNewAreaStart(pp, op) {
        const gp = [...pp.querySelectorAll(tZ)].filter(Np.q);
        for (const Zp of [...(0, Np.g)(pp), ...gp]) {
          if (op.has(Zp)) continue;
          const pp = this.getEnabledCandidates(Zp),
            gp = GZ(pp.map(WZ));
          if (gp >= 0) return pp[gp]
        }
        return null
      }
      pickInitial(pp) {
        let {
          includeDisabled: op = !1,
          waitForContent: gp = !1,
          enteredAtMs: Zp = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Tp = this.pickDefault(pp, {
          includeDisabled: op
        });
        if (Tp) return Tp;
        const zp = pp => op ? (0, Np.d)(pp) : this.getEnabledCandidates(pp);
        let Op = [];
        for (const bp of (0, Np.g)(pp))
          if (Op = zp(bp), Op.length > 0) break;
        if (0 === Op.length) {
          if (gp && performance.now() - Zp < 1e4 && (0, Np.n)(pp)) return null;
          Op = zp(pp)
        }
        const Dp = Op.map(KZ),
          ap = Xp(null),
          Bp = Op.filter(((pp, op) => mp(Dp[op], ap))),
          Ip = Bp.length > 0 ? Bp : Op,
          lp = GZ(Ip.map(WZ));
        return lp >= 0 ? Ip[lp] : null
      }
      validateFocus(pp, op) {
        if (this.pendingFocus) {
          var gp, Zp;
          const Tp = this.pendingFocus.find();
          if (Tp && (0, Np.r)(Tp, pp.root)) return this.pendingFocus = null, void this.setFocus(Tp, {
            byUser: !0
          });
          op > this.pendingFocus.untilMs && (null === (gp = (Zp = this.pendingFocus).holdWhile) || void 0 === gp || !gp.call(Zp)) && (this.pendingFocus = null)
        }
        const Tp = this.focused,
          zp = !!Tp && (0, Np.r)(Tp, pp.root);
        if (!(!zp && Tp && Tp === this.lastActivated && op - this.lastActivatedAtMs < 5e3 && pp.root.contains(Tp) && (0, Np.q)(Tp) && (0, Np.s)(Tp))) {
          if (!zp && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = op, void this.restoreLayerFocus(pp.root, !0);
          if ((!zp || !this.movedInLayer && !this.scrolledInLayer) && !(op - this.lastRefocusCheckMs < (zp ? 200 : 50)))
            if (this.lastRefocusCheckMs = op, zp) {
              const gp = op - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(pp.root) : null,
                Zp = null !== gp && void 0 !== gp ? gp : this.restoredFromMemory ? null : this.pickDefault(pp.root);
              Zp && Zp !== Tp && this.setFocus(Zp)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const op = this.pendingFocus;
                return this.focusNearest(pp.root, this.lastFocusedCentre), void(this.pendingFocus = op)
              }
              this.setFocus(this.pickPreferred(pp.root))
            }
        }
      }
      handleButtons(pp, op) {
        if (pp.wasPressed((0, Ip.i)("menuToggleCursor"))) return RZ(this.getHandoff()), !0;
        if (pp.wasPressed((0, Ip.i)("menuBack"))) {
          const pp = (0, Qp.n)(op.root);
          return pp ? this.setFocus(pp, {
            byUser: !0
          }) : pZ(this, op.root) || ((0, Qp.h)(op.root) ? this.returnToOpener(op.root) : this.backToStrip(op.root) || (0, jZ.b)()), !0
        }
        const gp = (0, Ip.i)("menuConfirm");
        var Zp, Tp;
        pp.wasPressed(gp) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (Zp = null === (Tp = this.focused) || void 0 === Tp ? void 0 : Tp.getAttribute("data-pad-repeat")) && void 0 !== Zp ? Zp : null, this.confirmRepeated = pp.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (pp.wasReleased(gp)) {
          const pp = this.confirmPressedOn;
          if (this.confirmPressedOn = null, pp && !this.confirmRepeated && pp === this.focused && pp.isConnected && !(0, Np.s)(pp)) {
            const gp = pp.matches("[data-pad-tab]") ? pp.closest(hZ) : null;
            gp ? this.enterTab(pp, gp, op.root, performance.now()) : this.activate(pp)
          }
          return !0
        }
        return this.repeatConfirm(pp, gp), IZ(this, pp, op)
      }
      repeatConfirm(pp, op) {
        const gp = this.confirmPressedOn;
        gp && null !== this.confirmRepeatKey && pp.isHeld(op) && (gp === this.focused && gp.isConnected && !(0, Np.s)(gp) && gp.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? gp.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(gp)) : this.confirmRepeatKey = null)
      }
      backToStrip(pp) {
        const op = this.focused;
        if (!(0, bp.j)().menuBackToCategories) return !1;
        const gp = null !== op && void 0 !== op && op.isConnected ? this.tabStripNav.backToStrip(op, this.getEnabledCandidates(pp), pp) : null;
        return gp && this.setFocus(gp, {
          byUser: !0
        }), null !== gp
      }
      returnToOpener(pp) {
        const op = this.lastActivatedKey;
        op && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var gp;
          return null !== (gp = this.getEnabledCandidates(pp).find((pp => (0, Qp.F)(pp) === op))) && void 0 !== gp ? gp : null
        })))
      }
      activate(pp) {
        var op;
        if ((0, nZ.d)(pp) || (0, Qp.I)(pp)) return;
        this.lastActivatedKey = null !== (op = (0, Qp.F)(pp)) && void 0 !== op ? op : this.lastActivatedKey, this.lastActivated = pp, this.lastActivatedAtMs = performance.now(), this.rememberFocus(pp);
        const gp = this.layerRoot;
        if (gp) {
          const op = new Set(gp.querySelectorAll(xZ)),
            Zp = new Set(gp.querySelectorAll(`[data-pad-initial-area], ${tZ}`)),
            Tp = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Tp;
            return (0, Np.r)(pp, gp) ? null : null !== (Tp = this.pickDefault(gp, {
              exclude: op
            })) && void 0 !== Tp ? Tp : this.pickNewAreaStart(gp, Zp)
          }), 5e3, (() => pp.isConnected && (0, Np.s)(pp) && performance.now() - Tp < 6e4))
        }(0, Qp.d)(pp), (0, Qp.l)(pp)
      }
      handleDirections(pp, op, gp, Zp) {
        const Tp = Pg(op.layer.kind) ? (0, Ip.i)("chat") : null;
        for (const Dp of qp.z) {
          this.dpadRepeats.get(Dp).update(pp.isHeld(Dp), gp) && (Dp !== Tp || pp.wasPressed(Dp)) && this.move(op.root, Dp, gp, !0)
        }
        const zp = Zp ? (0, qp.i)(pp.leftStick, (0, bp.j)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Op = this.stickRepeat.update((0, qp.db)(zp), gp);
        if (Op && this.move(op.root, Op, gp, !0), this.retryMove && gp >= this.retryMove.atMs) {
          const {
            direction: pp
          } = this.retryMove;
          this.retryMove = null, this.move(op.root, pp, gp, !1)
        }
      }
      move(pp, op, gp, Zp) {
        var Tp;
        let zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Tp = this.tabOpenWait) || void 0 === Tp ? void 0 : Tp.wait) && op === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Op = this.focused;
        if (!Op || !Op.isConnected) {
          const op = this.pickInitial(pp);
          return void(op && this.setFocus(op, {
            byUser: !0
          }))
        }
        const Dp = "Left" === op || "Right" === op,
          ap = Dp ? (0, nZ.d)(Op) : null;
        if (ap) return void ap.adjust("Left" === op ? -1 : 1);
        const Bp = pp => null !== pp.closest("[data-pad-friends-column]"),
          Ip = Bp(Op),
          lp = KZ(Op),
          bp = Dp || Op.closest(hZ) ? null : (pp => {
            const op = new Map;
            return gp => {
              const Zp = gp.closest(hZ);
              if (!Zp) return !1;
              let Tp = op.get(Zp);
              if (void 0 === Tp) {
                const gp = KZ(Zp);
                Tp = sg(pp, gp) && (gp.right <= pp.left || gp.left >= pp.right), op.set(Zp, Tp)
              }
              return Tp
            }
          })(lp),
          jp = null !== Op.closest(EZ),
          qp = this.getEnabledCandidates(pp).filter((pp => pp !== Op && (Dp || Bp(pp) === Ip) && !(null !== bp && void 0 !== bp && bp(pp)) && (jp || !pp.closest(EZ)))),
          Cp = qp.map(KZ),
          ip = sp(Op, "y", pp),
          Up = Xp(ip);
        if (!zp && !mp(lp, Up)) {
          const pp = qp.filter(((pp, op) => mp(Cp[op], Up)));
          if (pp.length > 0) {
            const op = {
              x: Up.left + Up.width / 2,
              y: Up.top + Up.height / 2
            };
            return void this.setFocus(pp[Xg(op, pp.map(KZ))], {
              byUser: !0
            })
          }
        }
        const rp = Dp ? ((pp, op, gp) => {
            const Zp = KZ(pp),
              Tp = pp.closest(hZ),
              zp = Tp ? KZ(Tp) : null;
            return op.map(((op, Op) => {
              const Dp = gp[Op];
              if (Dp.bottom > Zp.top && Dp.top < Zp.bottom) return !0;
              const ap = op.closest(hZ);
              if (Tp && zp) return ap !== Tp && (null !== ap || Dp.bottom <= zp.top || Dp.top >= zp.bottom);
              if (ap) return !sg(Zp, KZ(ap));
              let Bp = pp;
              for (let gp = pp.parentElement; gp && !gp.contains(op); gp = gp.parentElement) Bp = gp;
              const Ip = KZ(Bp);
              return Dp.right > Ip.left && Dp.left < Ip.right
            }))
          })(Op, qp, Cp) : void 0,
          dp = Dp && !Op.closest(hZ) ? (pp => pp.map((pp => !pp.closest(mZ))))(qp) : void 0,
          Vp = ((pp, op) => {
            const gp = [];
            for (let Tp = pp; Tp; Tp = Tp.parentElement) gp.push(Tp);
            const Zp = new Map;
            return gp.forEach(((pp, op) => {
              Zp.set(pp, gp.length - 1 - op)
            })), op.map((pp => {
              for (let op = pp; op; op = op.parentElement) {
                const pp = Zp.get(op);
                if (void 0 !== pp) return pp
              }
              return -1
            }))
          })(Op, qp),
          vp = Dp ? "x" : "y",
          Sp = sp(Op, vp, pp);
        let Rp = Jg(lp, Cp, op, Vp, rp, dp);
        if (Rp >= 0 && Sp && !Sp.contains(qp[Rp])) {
          const pp = qp.flatMap(((pp, op) => Sp.contains(pp) ? [op] : [])),
            gp = op => op && pp.map((pp => op[pp])),
            Zp = Jg(lp, pp.map((pp => Cp[pp])), op, pp.map((pp => Vp[pp])), gp(rp), gp(dp));
          Rp = Zp >= 0 ? pp[Zp] : Rp
        }
        if (Rp >= 0) return void this.moveTo(Op, qp[Rp], qp, pp, op, zp);
        if (!Zp) return;
        const Fp = "Right" === op || "Down" === op ? 1 : -1;
        if (Sp && Mp(Sp, vp, Fp)) {
          const pp = "y" === vp ? Sp.clientHeight : Sp.clientWidth;
          np(Sp, vp, Fp * pp * .5), this.retryMove = {
            direction: op,
            atMs: gp + 80
          }
        }
      }
      moveTo(pp, op, gp, Zp, Tp, zp) {
        const Op = this.tabStripNav.findTabContent(pp, op, gp);
        Op && "true" !== pp.dataset.padSelected ? this.openTab(pp, Op, Zp, Tp) : zp && !Op || this.setFocus(this.tabStripNav.redirect(pp, op, gp, Zp), {
          byUser: !0
        })
      }
      openTab(pp, op, gp, Zp) {
        const Tp = op.parentElement;
        (0, Qp.d)(pp), this.focusWhenFound((() => "true" !== pp.dataset.padSelected ? null : op.isConnected ? this.tabStripNav.pickContentStart(op, this.getEnabledCandidates(gp), gp) : Tp ? this.tabStripNav.pickReplacedContentStart(pp, Tp, this.getEnabledCandidates(gp), gp) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Zp
        }
      }
      enterTab(pp, op, gp, Zp) {
        this.move(gp, (pp => {
          const op = [...pp.querySelectorAll(PZ)].filter((op => op.closest(wZ) === pp));
          if (op.length >= 2) {
            const pp = op[0].getBoundingClientRect(),
              gp = op[1].getBoundingClientRect();
            return Math.abs(gp.top - pp.top) > Math.abs(gp.left - pp.left) ? "Right" : "Down"
          }
          const gp = pp.getBoundingClientRect();
          return gp.height > gp.width ? "Right" : "Down"
        })(op), Zp, !1, !0), this.focused !== pp || this.pendingFocus || this.activate(pp)
      }
      handleScroll(pp, op) {
        const gp = (0, qp.i)(pp.rightStick, .2);
        if (0 === gp.x && 0 === gp.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Zp = pp.dtMs / 1e3;
        for (const zp of ["x", "y"]) {
          var Tp;
          const pp = gp[zp];
          if (0 === pp) continue;
          const Op = null !== (Tp = sp(this.focused, zp, op.root)) && void 0 !== Tp ? Tp : Lp(op.root, zp);
          if (!Op) continue;
          const Dp = Math.sign(pp) * pp * pp * 1500 * Zp + this.scrollRemainder[zp],
            ap = Math.trunc(Dp);
          this.scrollRemainder[zp] = Dp - ap, 0 !== ap && (np(Op, zp, ap), this.scrolledInLayer = !0)
        }
      }
    };
    var gT = gp(11149);
    var ZT = gp(11669),
      TT = gp(11677);
    const zT = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      OT = {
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
          ...zT,
          minIntervalMs: 1e3
        },
        preview: {
          ...zT,
          minIntervalMs: 0
        }
      };
    const DT = new class {
        constructor(pp) {
          this.deps = pp, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = pp => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", pp))
          }
        }
        play(pp, op) {
          const gp = OT[pp];
          if (!this.deps.isVibrationOn() || gp.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Zp = this.lastPlayedMs[pp];
          if (void 0 !== Zp && op - Zp < gp.minIntervalMs) return !1;
          const Tp = this.deps.getActuator();
          if (!Tp) return !1;
          this.lastPlayedMs[pp] = op;
          const {
            duration: zp,
            strongMagnitude: Op,
            weakMagnitude: Dp
          } = gp;
          try {
            Tp.playEffect("dual-rumble", {
              duration: zp,
              strongMagnitude: Op,
              weakMagnitude: Dp
            }).catch(this.logFailure)
          } catch (ap) {
            this.logFailure(ap)
          }
          return !0
        }
      }({
        getActuator: () => (pp => {
          const op = null === pp || void 0 === pp ? void 0 : pp.vibrationActuator;
          return "function" === typeof(null === op || void 0 === op ? void 0 : op.playEffect) ? op : null
        })(Op.c.getActiveGamepad()),
        isVibrationOn: () => (0, bp.j)().vibration,
        isPadInUse: jp.i
      }),
      aT = pp => {
        DT.play(pp, performance.now())
      };
    var BT = gp(11158),
      IT = gp(5724),
      lT = gp(828),
      bT = gp(33),
      jT = gp(1265);
    class qT {
      constructor(pp) {
        this.deps = pp
      }
      check() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const op = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!op) return "skipped";
        const gp = pp ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === gp || this.deps.readReportedVisitId() === gp ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(gp), this.deps.bl(op, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const CT = "controllerUsageReportedVisit";
    var iT = gp(1840),
      UT = gp(2348),
      rT = gp(1946),
      dT = gp(1574);
    const VT = pp => ({
        translationKey: `controller:${pp}`
      }),
      vT = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: VT("padButtonView"),
        Menu: VT("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: VT("padButtonDpadUp"),
        Down: VT("padButtonDpadDown"),
        Left: VT("padButtonDpadLeft"),
        Right: VT("padButtonDpadRight"),
        Home: VT("padButtonHome"),
        LeftStick: VT("padButtonLeftStick"),
        RightStick: VT("padButtonRightStick")
      },
      ST = {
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
          View: VT("padButtonCreate"),
          Menu: VT("padButtonOptions")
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
      RT = (pp, op) => {
        var gp;
        const Zp = null !== (gp = ST[pp][op]) && void 0 !== gp ? gp : vT[op];
        return "string" === typeof Zp ? Zp : (0, Tp.y)(dT.f.get().getCurrentLanguageCode(), Zp.translationKey)
      },
      FT = pp => {
        let {
          glyph: op,
          family: gp,
          className: Zp
        } = pp;
        const Tp = (0, jp.z)(),
          zp = null !== gp && void 0 !== gp ? gp : Tp,
          Op = (0, BT.f)(zp, op);
        return (0, wp.jsx)("span", {
          className: Gp()("ControllerGlyph", Zp),
          role: "img",
          "aria-label": RT(zp, op),
          style: {
            "--pad-glyph-mask": `url(${Op})`,
            "--pad-glyph-aspect": (0, BT.b)(zp, op)
          }
        })
      };
    var AT = gp(2552);
    const yT = pp => {
      let {
        action: op
      } = pp;
      const {
        t: gp
      } = (0, Tp.D)();
      switch (op.kind) {
        case "reload":
          return (0, wp.jsx)("span", {
            children: gp("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, wp.jsx)(AT.d, {
            text: op.description ? [{
              icon: op.icon
            }, ` ${op.description}`] : [{
              icon: op.icon
            }]
          });
        case "touchButton":
          return (0, wp.jsx)(AT.d, {
            text: op.label
          })
      }
    };
    var sT = gp(11683);
    const JT = pp => {
      let {
        hold: op
      } = pp;
      return (0, wp.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${op.holdMs}ms`
        },
        children: (0, wp.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, op.id)
    };
    var LT = gp(11703),
      kT = gp(11707),
      MT = gp(11710),
      nT = gp(11701);
    const XT = () => {
        const {
          gameState: pp
        } = (0, ap.m)(["gameState"]), op = (0, jp.x)(), [Zp, Tp] = (0, Wp.useState)(!1), [zp, Op] = (0, Wp.useState)(!1);
        return (0, Wp.useEffect)((() => {
          "inGame" === pp && Tp(!0)
        }), [pp]), (0, Wp.useEffect)((() => {
          if (!Zp) return;
          let pp = null,
            op = !1;
          return Promise.all([gp.e(97), gp.e(119), gp.e(329), gp.e(330), gp.e(118), gp.e(300), gp.e(156)]).then((() => gp(42874))).then((pp => pp.startWasmPadGameplay)).then((gp => {
            op || (pp = gp())
          })).catch((pp => {
            console.error("Pad gameplay failed to load", pp), op || Op(!0)
          })), () => {
            var gp;
            op = !0, null === (gp = pp) || void 0 === gp || gp()
          }
        }), [Zp]), (0, Wp.useEffect)((() => {
          zp && op && (Op(!1), iT.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((pp => {
            !0 === pp && (0, UT.reloadBloxd)()
          })))
        }), [zp, op]), (0, wp.jsxs)(wp.Fragment, {
          children: [(0, wp.jsx)(mT, {}), (0, wp.jsx)(WT, {}), (0, wp.jsx)(cT, {})]
        })
      },
      mT = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, jp.x)(), {
          gameState: gp,
          isUiHidden: Zp
        } = (0, ap.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: zp
        } = (0, bp.t)(), Op = (0, sT.h)(), Dp = (0, sT.k)(), [Bp, lp] = (0, Wp.useState)(MT.c);
        return (0, rT.f)(nT.p, lp), !op || zp || Zp || "inGame" !== gp || !Op && !Bp ? null : (0, wp.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Op && (0, wp.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, wp.jsx)(FT, {
              glyph: (0, Ip.i)("actionButton")
            }), (0, wp.jsx)(yT, {
              action: Op
            }), Dp && (0, wp.jsx)("span", {
              className: "PadActionHintMore",
              children: pp("controller:gameplayActionWheelHint")
            })]
          }), Bp && (0, wp.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, wp.jsx)(FT, {
              glyph: (0, Ip.i)("pickBlock")
            }), (0, wp.jsx)("span", {
              children: pp("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      WT = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, jp.x)(), {
          gameState: gp,
          isUiHidden: Zp
        } = (0, ap.m)(["gameState", "isUiHidden"]), [zp, Op] = (0, Wp.useState)(LT.b);
        return (0, rT.f)(nT.m, Op), op && !Zp && "inGame" === gp && zp ? (0, wp.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, wp.jsx)("span", {
            children: pp("controller:gameplayDropStack")
          }), (0, wp.jsx)(JT, {
            hold: zp
          })]
        }) : null
      },
      cT = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, jp.x)(), {
          gameState: gp,
          isUiHidden: Zp
        } = (0, ap.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: zp
        } = (0, bp.t)(), [Op, Dp] = (0, Wp.useState)(kT.c);
        return (0, rT.f)(nT.j, Dp), op && !Zp && "inGame" === gp && Op ? (0, wp.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!zp && (0, wp.jsx)(FT, {
            glyph: (0, Ip.i)("attack")
          }), (0, wp.jsx)("span", {
            children: pp("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var GT = gp(11716),
      wT = gp(4239),
      PT = gp(11123);
    const HT = pp => pp && !(0, GT.d)(Cg.d.get("shopInfo")),
      uT = () => {
        const pp = "inGame" === (0, ap.m)(["gameState"]).gameState;
        return (0, wT.g)("shopInfo", (() => {
          (0, PT.i)(HT(pp))
        })), (0, Wp.useEffect)((() => {
          (0, PT.i)(HT(pp))
        }), [pp]), null
      },
      YT = () => {
        const {
          t: pp
        } = (0, Tp.D)(), {
          hideButtonHints: op
        } = (0, bp.t)();
        (0, jp.z)();
        const gp = (0, Ho.g)();
        return (0, Wp.useEffect)((() => (() => {
          const pp = lp.b.register({
              name: "inventory",
              isActive: Dg.isActive,
              onFrame: Dg.onFrame,
              onDeactivate: Dg.onDeactivate,
              wakePressActs: Dg.wakePressActs
            }),
            op = pp => {
              Dg.noteRealPointer(pp), Dg.shouldBlockRealPointer(pp) && pp.stopPropagation()
            };
          for (const Op of ag) window.addEventListener(Op, op, !0);
          const gp = (0, Kp.g)((() => {
              "inventory" !== lp.b.getActiveConsumerName() && Dg.forgetSurface()
            })),
            Zp = pp => {
              const op = pp.target;
              (0, jp.i)() && (0, tp.k)(op) && op.closest(Fo) && (0, Kp.d)() && (0, Kp.m)(op)
            };
          document.addEventListener("focusout", Zp, !0);
          const {
            invalidate: Tp,
            onScroll: zp
          } = Dg.targets;
          return document.addEventListener("scroll", zp, !0), window.addEventListener("resize", Tp), () => {
            pp(), gp();
            for (const pp of ag) window.removeEventListener(pp, op, !0);
            document.removeEventListener("scroll", zp, !0), document.removeEventListener("focusout", Zp, !0), window.removeEventListener("resize", Tp), Dg.targets.disconnect()
          }
        })()), []), (0, wp.jsxs)(wp.Fragment, {
          children: [(0, wp.jsx)(xp, {
            placer: Dg.ring,
            className: "InventorySlotCursorRing"
          }), gp.showing && !op && (0, wp.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: fp(gp).map((op => {
              let {
                actions: Zp,
                labelKey: Tp
              } = op;
              return (0, wp.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Zp.map((pp => (0, wp.jsx)(FT, {
                  glyph: (0, Ip.i)(pp)
                }, pp))), (0, wp.jsx)("span", {
                  children: pp(`controller:${Tp}`)
                }), "inventoryDrop" === Tp && gp.dropStackHold && (0, wp.jsx)(JT, {
                  hold: gp.dropStackHold
                })]
              }, Tp)
            }))
          })]
        })
      },
      xT = [{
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
      QT = pp => Array.from(pp).map((pp => ({
        type: "char",
        char: pp,
        width: 1
      }))),
      ET = function(pp) {
        return {
          type: "command",
          command: pp,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      hT = [ET("page", 2), ET("otherPage"), ET("caretLeft"), ET("space", 3), ET("caretRight"), ET("close", 1.5), ET("submit", 1.5)],
      tT = [ET("page", 2), ET("otherPage"), ET("caretLeft"), ET("space", 2), ET("caretRight"), ET("newline"), ET("close", 1.5), ET("submit", 1.5)],
      eT = [
        [...QT("1234567890"), ET("backspace")], QT("qwertyuiop/"), QT("asdfghjkl'?"), [ET("shift", 2), ...QT("zxcvbnm,.")]
      ],
      fT = [
        [...QT("1234567890"), ET("backspace")], QT("!@#$%^&*()/"), QT('-_=+[]{};:"'), QT("~`|\\<>'\u20ac\xa3,.")
      ],
      KT = {
        letters: eT,
        accents: [
          [...QT("1234567890"), ET("backspace")], QT("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), QT("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ET("shift", 2), ...QT("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: fT
      },
      NT = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      pz = (pp, op) => "letters" === pp ? op ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === pp ? "symbols" : "accents"
      },
      oz = function(pp, op) {
        const gp = ((pp, op) => [...KT[pp], op ? tT : hT])(pp, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === op) return gp;
        const Zp = Math.min(2, gz(gp[0]) / op);
        return [Array.from({
          length: op
        }, ((pp, op) => ({
          type: "phrase",
          phraseIndex: op,
          width: Zp
        }))), ...gp]
      },
      gz = pp => pp.reduce(((pp, op) => pp + op.width), 0),
      Zz = pp => Math.max(...pp.map(gz)),
      Tz = (pp, op) => {
        const gp = pp[op.row];
        let Zp = (Zz(pp) - gz(gp)) / 2;
        for (let Tp = 0; Tp < op.col; Tp++) Zp += gp[Tp].width;
        return Zp + gp[op.col].width / 2
      },
      zz = (pp, op, gp) => {
        let Zp = 0,
          Tp = 1 / 0;
        for (let zp = 0; zp < pp[op].length; zp++) {
          const Op = Math.abs(Tz(pp, {
            row: op,
            col: zp
          }) - gp);
          Op < Tp - 1e-9 && (Zp = zp, Tp = Op)
        }
        return Zp
      },
      Oz = (pp, op) => {
        const gp = Math.max(0, Math.min(pp.length - 1, op.row));
        return {
          row: gp,
          col: Math.max(0, Math.min(pp[gp].length - 1, op.col))
        }
      },
      Dz = (pp, op, gp) => "once" === pp && op - gp <= 400 ? "caps" : "off" === pp ? "once" : "off",
      az = (pp, op) => "once" === pp && (pp => pp.toLowerCase() !== pp.toUpperCase())(op) ? "off" : pp,
      Bz = (pp, op, gp) => {
        if ("symbols" === op || "off" === gp) return pp;
        const Zp = pp.toUpperCase();
        return 1 === Zp.length ? Zp : pp
      };
    var Iz = gp(11577),
      lz = gp(11722);
    const bz = {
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
      jz = ["gB", "nameTag"],
      qz = pp => {
        const op = pp.target instanceof HTMLTextAreaElement && !jz.includes(pp.kind);
        return oz(pp.page, "chat" === pp.kind ? lz.f.length : 0, op)
      },
      Cz = pp => {
        const op = pp.getBoundingClientRect(),
          gp = window.innerHeight,
          Zp = op.top + op.height / 2 < gp / 2 ? "bottom" : "top",
          Tp = "bottom" === Zp ? gp - op.bottom - 6 : op.top - 6;
        return {
          placement: Zp,
          maxHeightPx: Math.min(.46 * gp, Math.max(.3 * gp, Tp))
        }
      },
      iz = pp => {
        (0, cg.j)(pp) ? (0, cg.c)().close(): (oT.noteChosenStop(pp), pp.blur())
      };
    class Uz {
      constructor(pp) {
        this.host = pp, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(pp, op) {
        this.phraseTexts = pp, this.phrasesFill = op
      }
      pressKey(pp) {
        const op = this.host.getState(),
          gp = qz(op),
          Zp = gp[pp.row][pp.col];
        this.host.setState({
          ...op,
          focus: pp,
          preferredX: Tz(gp, pp)
        }), "char" === Zp.type ? this.typeChar(Zp.char) : "command" === Zp.type ? this.runCommand(Zp.command) : this.sendPhrase(Zp.phraseIndex)
      }
      runCommand(pp) {
        const op = this.host.getState();
        switch (pp) {
          case "backspace":
            (0, tp.e)(op.target);
            break;
          case "space":
            (0, tp.h)(op.target, " ");
            break;
          case "newline":
            (0, tp.h)(op.target, "\n");
            break;
          case "caretLeft":
            (0, tp.o)(op.target, -1);
            break;
          case "caretRight":
            (0, tp.o)(op.target, 1);
            break;
          case "shift": {
            const pp = performance.now();
            this.host.setState({
              ...op,
              shift: Dz(op.shift, pp, this.lastShiftPressMs)
            }), this.lastShiftPressMs = pp;
            break
          }
          case "page":
          case "otherPage": {
            const gp = pz(op.page, op.accentsFirst)[pp];
            this.host.setState({
              ...op,
              page: gp,
              focus: Oz(qz({
                ...op,
                page: gp
              }), op.focus)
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
            (0, cg.j)(op.target) && (0, cg.c)().selectNextChannel()
        }
      }
      submit() {
        var pp, op;
        const {
          target: gp
        } = this.host.getState();
        this.host.hide(), (0, cg.j)(gp) ? (0, cg.c)().submit() : (oT.noteChosenStop(gp), null === (pp = (op = (0, cg.f)(gp)).submit) || void 0 === pp || pp.call(op), document.activeElement === gp && gp.blur())
      }
      close() {
        const {
          target: pp
        } = this.host.getState();
        this.host.hide(), iz(pp)
      }
      typeChar(pp) {
        const {
          target: op,
          page: gp,
          shift: Zp
        } = this.host.getState();
        (0, tp.h)(op, Bz(pp, gp, Zp)), this.host.setState({
          ...this.host.getState(),
          shift: az(Zp, pp)
        })
      }
      sendPhrase(pp) {
        if (this.phrasesFill) {
          const {
            target: op
          } = this.host.getState(), gp = this.phraseTexts[pp];
          gp && (op.setSelectionRange(0, op.value.length), (0, tp.h)(op, gp))
        } else lz.h.claim(performance.now()) && (this.host.hide(), (0, cg.c)().sendLine(this.phraseTexts[pp]))
      }
    }
    var rz = gp(11594);
    const dz = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Vz = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class vz {
      constructor(pp, op) {
        this.host = pp, this.editor = op, this.lastDirection = null, this.navRepeat = new qp.c((0, Cp.b)(dz)), this.commandRepeats = new Map(xT.filter((pp => {
          let {
            repeats: op
          } = pp;
          return op
        })).map((pp => {
          let {
            command: op
          } = pp;
          return [op, (0, Cp.b)(Vz)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const pp of this.commandRepeats.values()) pp.reset()
      }
      onVisibleFrame(pp) {
        const op = performance.now();
        for (const {
            command: Tp,
            action: zp
          }
          of xT) {
          const gp = (0, Ip.i)(zp),
            Zp = this.commandRepeats.get(Tp);
          if ((Zp ? Zp.update(pp.isHeld(gp), op) : pp.wasPressed(gp)) && (this.editor.runCommand(Tp), !this.host.getState().visible)) return
        }
        if (pp.wasPressed((0, Ip.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const gp = this.readNavDirection(pp);
        this.lastDirection = gp;
        const Zp = this.navRepeat.update(gp, op);
        Zp && this.navigate(Zp)
      }
      onHiddenFrame(pp, op) {
        var gp;
        if (pp.wasPressed((0, Ip.i)("keyboardClose"))) return void iz(op);
        const Zp = (0, Ip.i)("keyboardType");
        if (pp.wasPressed(Zp)) return lp.b.consumeButton(Zp), void this.host.open(op);
        const Tp = this.readNavDirection(pp),
          zp = null !== Tp && Tp !== this.lastDirection;
        if (this.lastDirection = Tp, !zp || (0, cg.j)(op)) return;
        const Op = (null === (gp = (0, jZ.e)()) || void 0 === gp ? void 0 : gp.root.contains(op)) || null !== op.closest(".EntireInventoryWrapper");
        iz(op), Op && lp.b.handOffHeldInput()
      }
      navigate(pp) {
        const op = this.host.getState();
        if ("Up" === pp && 0 === op.focus.row && "chat" === op.kind) return (0, cg.c)().stepHistory(), void this.host.setState({
          ...op
        });
        const gp = ((pp, op, gp, Zp) => {
          if ("Left" === gp || "Right" === gp) {
            const Zp = pp[op.row].length,
              Tp = (op.col + ("Right" === gp ? 1 : -1) + Zp) % Zp,
              zp = {
                row: op.row,
                col: Tp
              };
            return {
              pos: zp,
              preferredX: Tz(pp, zp)
            }
          }
          const Tp = (op.row + ("Down" === gp ? 1 : -1) + pp.length) % pp.length;
          return {
            pos: {
              row: Tp,
              col: zz(pp, Tp, Zp)
            },
            preferredX: Zp
          }
        })(qz(op), op.focus, pp, op.preferredX);
        this.host.setState({
          ...op,
          focus: gp.pos,
          preferredX: gp.preferredX
        })
      }
      readNavDirection(pp) {
        for (const op of qp.z)
          if (pp.isHeld(op)) return op;
        return (0, qp.db)((0, qp.i)(pp.leftStick, (0, bp.j)().moveDeadzone))
      }
    }
    const Sz = ["Up", "Down", "Left", "Right"],
      Rz = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Fz = new class {
      constructor() {
        this.state = bz, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Uz(this), this.padInput = new vz(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(pp) {
        const op = pp.visible !== this.state.visible;
        this.state = pp;
        for (const gp of this.listeners) gp();
        op && Bp.e.Zl(rz.d, pp.visible)
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      install() {
        const pp = lp.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, tp.k)(document.activeElement),
            onFrame: pp => {
              this.onFrame(pp)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: pp => Sz.includes(pp) || !this.state.visible && pp === (0, Ip.i)("keyboardType")
          }),
          op = pp => {
            const op = pp.target;
            (0, tp.k)(op) && (op === this.pendingChatInput || (0, jp.i)() ? this.open(op) : this.state.visible && op !== this.state.target && (this.ownedField = null, this.hide()))
          },
          gp = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Zp = pp => {
            pp.isTrusted && this.state.visible && (pp => !pp.repeat && !Rz.has(pp.key) && !(0, Iz.c)(pp.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(pp.key))(pp) && this.hide()
          },
          Tp = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Cz(this.state.target)
            })
          };
        document.addEventListener("focusin", op, !0), document.addEventListener("focusout", gp, !0), window.addEventListener("keydown", Zp, !0), window.addEventListener("resize", Tp);
        const zp = Bp.e.subscribe(nT.d, (() => {
            this.openChat()
          })),
          Op = Bp.e.subscribe(rz.f, (pp => {
            this.openForField(pp)
          }));
        return () => {
          pp(), document.removeEventListener("focusin", op, !0), document.removeEventListener("focusout", gp, !0), window.removeEventListener("keydown", Zp, !0), window.removeEventListener("resize", Tp), Bp.e.unsubscribe(zp), Bp.e.unsubscribe(Op), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const pp = (0, cg.c)();
        pp ? document.activeElement !== pp.input ? (this.clearPendingChat(), this.pendingChatInput = pp.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), pp.open()) : this.open(pp.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(pp) {
        (0, tp.k)(pp) ? (document.activeElement !== pp && pp.focus(), document.activeElement === pp && this.open(pp)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", pp)
      }
      open(pp) {
        var op;
        if (this.clearPendingChat(), this.ownedField = pp, this.state.visible && this.state.target === pp) return;
        this.restoreInputMode(), (0, tp.q)(pp), this.savedInputMode = pp.getAttribute("inputmode"), pp.setAttribute("inputmode", "none");
        const gp = {
          ...bz,
          visible: !0,
          target: pp,
          kind: (0, cg.j)(pp) ? "chat" : null !== (op = (0, cg.f)(pp).kind) && void 0 !== op ? op : null,
          accentsFirst: (Zp = dT.f.get().getCurrentLanguageCode(), NT.has(Zp)),
          ...Cz(pp)
        };
        var Zp;
        const Tp = qz(gp),
          zp = ((pp, op) => {
            for (let gp = 0; gp < pp.length; gp++) {
              const Zp = pp[gp].findIndex((pp => "char" === pp.type && pp.char === op));
              if (-1 !== Zp) return {
                row: gp,
                col: Zp
              }
            }
            return null
          })(Tp, "q");
        this.padInput.reset(), this.setState({
          ...gp,
          focus: zp,
          preferredX: Tz(Tp, zp)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(bz))
      }
      onFrame(pp) {
        if (this.releaseLostField()) return;
        const op = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(pp) : (0, tp.k)(op) && this.padInput.onHiddenFrame(pp, op)
      }
      releaseLostField() {
        const pp = this.ownedField;
        return !(null === pp || pp.isConnected && document.activeElement === pp) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: pp
        } = this.state;
        pp && (null === this.savedInputMode ? pp.removeAttribute("inputmode") : pp.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Az = gp(11725),
      yz = gp(5451),
      sz = gp(1607);
    const Jz = new Map(xT.map((pp => {
        let {
          command: op,
          action: gp
        } = pp;
        return [op, gp]
      }))),
      Lz = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      kz = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        gB: "controller:keyboardTargetBookTitle"
      },
      Mz = pp => {
        const op = (() => {
          const [, pp] = (0, Wp.useReducer)((pp => pp + 1), 0);
          return pp
        })();
        (0, Wp.useEffect)((() => {
          if (!pp) return;
          const gp = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Tp of gp) pp.addEventListener(Tp, op);
          document.addEventListener("selectionchange", op);
          const Zp = new MutationObserver(op);
          return Zp.observe(pp, {
            attributeFilter: ["placeholder"]
          }), () => {
            Zp.disconnect();
            for (const Zp of gp) pp.removeEventListener(Zp, op);
            document.removeEventListener("selectionchange", op)
          }
        }), [pp, op])
      },
      nz = pp => {
        pp.preventDefault()
      },
      Xz = pp => {
        "mouse" !== pp.pointerType && pp.preventDefault()
      },
      mz = () => {
        var pp;
        const {
          t: op
        } = (0, Tp.D)(), gp = (() => {
          const [pp, op] = (0, Wp.useState)(Fz.getState());
          return (0, Wp.useEffect)((() => Fz.subscribe((() => {
            op(Fz.getState())
          }))), []), pp
        })(), Zp = (0, jp.x)(), zp = (0, Wp.useRef)(null);
        (0, bp.t)(), (0, jp.z)(), (0, Wp.useEffect)((() => {
          const pp = Fz.install(),
            op = null;
          return () => {
            pp(), null === op || void 0 === op || op()
          }
        }), []);
        const Op = (0, Az.p)(),
          Dp = gp.visible && "chat" === gp.kind ? gp.target : null;
        Mz(Dp);
        const ap = null !== (pp = null === Dp || void 0 === Dp ? void 0 : Dp.value) && void 0 !== pp ? pp : "",
          Bp = (0, lz.c)(ap, ap.startsWith("/") ? (0, yz.e)() : [], lz.f.length),
          lp = ap.startsWith("/"),
          qp = lp ? lz.f.map(((pp, op) => {
            var gp;
            return null !== (gp = Bp[op]) && void 0 !== gp ? gp : ""
          })) : Op;
        if ((0, Wp.useEffect)((() => {
            Fz.editor.setPhraseRow(qp, lp)
          })), (0, Wp.useEffect)((() => {
            const pp = zp.current;
            if (pp) return pp.addEventListener("touchstart", nz, {
              passive: !1
            }), () => {
              pp.removeEventListener("touchstart", nz)
            }
          }), [gp.visible]), !gp.visible) return null;
        const Cp = qz(gp),
          ip = Zz(Cp),
          Up = pp => "char" === pp.type ? Bz(pp.char, gp.page, gp.shift) : "phrase" === pp.type ? qp[pp.phraseIndex] : (pp => {
            switch (pp) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === gp.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Lz[pz(gp.page, gp.accentsFirst)[pp]];
              case "space":
                return op("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return op("chat" === gp.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(pp.command),
          rp = pp => {
            Fz.editor.pressKey(pp)
          };
        return (0, wp.jsxs)(sz.b, {
          level: 3,
          ref: zp,
          className: Gp()(cg.r, "top" === gp.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: gp.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Cp.length,
            "--pad-keyboard-height": `${gp.maxHeightPx}px`
          },
          onPointerDown: Xz,
          onMouseDown: nz,
          children: [(0, wp.jsx)(Wz, {
            target: gp.target,
            label: gp.kind ? op(kz[gp.kind]) : gp.target.placeholder || op("controller:keyboardTargetText")
          }), (0, wp.jsx)("div", {
            className: "PadKeyboardRows",
            children: Cp.map(((pp, op) => (0, wp.jsx)("div", {
              className: Gp()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === pp[0].type
              }),
              children: pp.map(((pp, Tp) => {
                const zp = Zp && gp.focus.row === op && gp.focus.col === Tp,
                  Op = "command" === pp.type ? Jz.get(pp.command) : void 0;
                return (0, wp.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: pp.width / ip * 100 + "%"
                  },
                  children: (0, wp.jsxs)(sz.b, {
                    level: 2,
                    className: Gp()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: zp,
                      PadKeyboardKeyCommand: "command" === pp.type,
                      PadKeyboardKeyPhrase: "phrase" === pp.type,
                      PadKeyboardKeyActive: "command" === pp.type && "shift" === pp.command && "off" !== gp.shift,
                      PadKeyboardKeySubmit: "command" === pp.type && "submit" === pp.command
                    }),
                    role: "button",
                    onClick: () => {
                      rp({
                        row: op,
                        col: Tp
                      })
                    },
                    onTouchEnd: pp => {
                      var gp, Zp;
                      pp.preventDefault(), gp = pp.changedTouches[0], Zp = pp.currentTarget.getBoundingClientRect(), gp && gp.clientX >= Zp.left && gp.clientX <= Zp.right && gp.clientY >= Zp.top && gp.clientY <= Zp.bottom && rp({
                        row: op,
                        col: Tp
                      })
                    },
                    children: [(0, wp.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Up(pp)
                    }), Zp && Op && (0, wp.jsx)(FT, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Ip.i)(Op)
                    })]
                  })
                }, Tp)
              }))
            }, op)))
          })]
        })
      },
      Wz = pp => {
        let {
          target: op,
          label: gp
        } = pp;
        Mz(op);
        const Zp = (0, Wp.useRef)(null),
          Tp = (0, Wp.useRef)(null),
          zp = op instanceof HTMLTextAreaElement;
        (0, Wp.useLayoutEffect)((() => {
          const pp = Zp.current,
            op = Tp.current;
          zp ? pp.scrollTop = op.offsetTop - pp.clientHeight / 2 : pp.scrollLeft = op.offsetLeft - pp.clientWidth / 2
        }));
        const {
          value: Op,
          start: Dp,
          end: ap
        } = (0, tp.r)(op), Bp = "password" === op.type ? "\u2022".repeat(Op.length) : Op;
        return (0, wp.jsxs)(sz.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, wp.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: gp
          }), (0, wp.jsxs)("div", {
            ref: Zp,
            className: Gp()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: zp
            }),
            children: [(0, wp.jsx)("span", {
              children: Bp.slice(0, Dp)
            }), (0, wp.jsx)("span", {
              ref: Tp,
              className: "PadKeyboardCaret"
            }), Dp !== ap && (0, wp.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Bp.slice(Dp, ap)
            }), (0, wp.jsx)("span", {
              children: Bp.slice(ap)
            }), 0 === Bp.length && op.placeholder && op.placeholder !== gp && (0, wp.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: op.placeholder
            })]
          })]
        })
      };
    var cz = gp(1894),
      Gz = gp(6181);
    const wz = function() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return op.map(Ip.i)
      },
      Pz = (pp, op) => {
        const gp = oZ(pp);
        return gp ? [{
          glyphs: [gp],
          labelKey: op
        }] : []
      },
      Hz = () => {
        const pp = bg.b.stack();
        if (qg.c) return Pz("leaderboard", (0, jg.o)(pp) && TZ() ? "controller:menusLobby" : "controller:menusClose");
        const op = (0, jg.t)(pp);
        return (0, jg.g)(op) ? Pz("leaderboard", "controller:menusClose") : op === Ig.t.LOBBY_LEADERBOARD ? [] : Pz("leaderboard", "controller:menusLobby")
      },
      uz = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Yz = "--pad-hint-bar-clearance",
      xz = "[data-pad-hint-bar-avoid]",
      Qz = pp => {
        const op = [];
        for (const gp of pp)(0, Np.q)(gp) && op.push(gp.getBoundingClientRect());
        return op
      },
      Ez = pp => {
        if (!pp) return null;
        const op = (0, jZ.e)(),
          gp = op ? Qz(((pp, op) => {
            const gp = pp.closest(xz);
            return gp ? [gp] : ("popup" === op ? document : pp).querySelectorAll(xz)
          })(op.root, op.layer.kind)) : [],
          Zp = !op || op.root.hasAttribute("data-pad-shows-hud");
        if (((0, Gz.k)(null === op || void 0 === op ? void 0 : op.layer.kind, (0, Gz.n)()) || Zp) && gp.push(...Qz(document.querySelectorAll(uz.join(",")))), 0 === gp.length) return null;
        const {
          width: Tp,
          height: zp
        } = pp.getBoundingClientRect(), Op = window.innerHeight - 8, Dp = (0, Gz.r)(Op, {
          width: Tp,
          height: zp
        }, window.innerWidth / 2, gp, 8);
        return Dp === Op ? null : Math.round(window.innerHeight - Dp)
      },
      hz = pp => {
        const op = document.documentElement.style,
          gp = pp ? `${Math.round(window.innerHeight-pp.getBoundingClientRect().top)}px` : "";
        op.getPropertyValue(Yz) !== gp && (gp ? op.setProperty(Yz, gp) : op.removeProperty(Yz))
      },
      tz = () => {
        const {
          t: pp
        } = (0, Tp.D)(), {
          hideButtonHints: op
        } = (0, bp.t)(), gp = (0, jp.x)(), [Zp, zp] = (0, Wp.useState)(!1), [Op, Bp] = (0, Wp.useState)([]), [Cp, ip] = (0, Wp.useState)(null), Up = (0, Wp.useRef)(null), rp = (0, Wp.useRef)(null);
        (0, rT.f)(rz.d, (pp => {
          zp(pp)
        })), (0, rT.f)(Gz.p, (() => {
          var pp;
          null === (pp = rp.current) || void 0 === pp || pp.call(rp)
        }));
        const dp = gp && !op && !Zp;
        return (0, Wp.useEffect)((() => {
          if (!dp) return;
          let pp = null;
          const op = () => {
            const op = (() => {
                var pp;
                const op = lp.b.getActiveConsumerName(),
                  gp = (0, Gz.h)();
                if (gp) {
                  const pp = (0, Ip.i)(gp),
                    op = "emoteWheel" === gp && "wheel" === (0, bp.j)().emoteButton || !(0, qp.G)(lp.b.getLastFrame().values, pp) ? {
                      glyphs: wz("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [pp],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Ip.A)(pp)],
                    labelKey: "controller:wheelChoose"
                  }, op, {
                    glyphs: wz("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Zp = (0, jZ.e)();
                if (!Zp || "focus" !== op && "cursor" !== op) return (0, Gz.d)(Ip.i);
                const Tp = [],
                  zp = {
                    glyphs: wz("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Op = (0, Qp.z)(Zp.root),
                  Dp = Op ? !(0, Np.s)(Op) : Boolean(Zp.layer.close),
                  Bp = !Op && Zp.layer.closeLabelKey ? Zp.layer.closeLabelKey : zp.labelKey,
                  jp = Dp ? [{
                    ...zp,
                    labelKey: Bp
                  }] : [],
                  Cp = Pg(Zp.layer.kind) ? [{
                    glyphs: wz("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === op) return Tp.push({
                  glyphs: wz("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Tp.push({
                  glyphs: wz("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Tp.push(...jp), Tp.push(...Cp), Tp.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), sZ() && Tp.push({
                  glyphs: wz("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Tp;
                const ip = oT.getFocused();
                ip && (0, nZ.d)(ip) ? Tp.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : ip && (0, Qp.I)(ip) ? Tp.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Tp.push({
                  glyphs: wz("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Up = ip ? null === (pp = vg(ip)) || void 0 === pp ? void 0 : pp.dataset.padSecondary : void 0;
                Up && Tp.push({
                  glyphs: wz("menuSecondary"),
                  labelKey: Up
                }), Tp.push(...null !== ip && void 0 !== ip && ip.closest("[data-pad-friends-column]") ? [zp] : jp), Tp.push(...Cp);
                const rp = "home" === Zp.layer.kind;
                return zZ(Zp.root) || !Eg(Zp.root) && !OZ(Zp) ? rp && Tp.push({
                  glyphs: wz("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : Tp.push({
                  glyphs: wz("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), rp && (Tp.push(...Pz("inventory", "controller:menusFriends")), Up || Tp.push({
                  glyphs: wz("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), Tp.push(...Pz("pause", qg.c ? "general:menu" : "controller:menusSettings")), Tp.push(...Pz("leaderboard", "controller:menusNotifications"))), "inGame" === ap.b.get("gameState") && "popup" !== Zp.layer.kind && (0, lg.v)() && Tp.push(...Hz()), Tp.push({
                  glyphs: wz("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Tp
              })(),
              gp = Ez(Up.current),
              Zp = ((pp, op) => `${pp.map((pp=>`${pp.glyphs.join("+")}:${pp.labelKey}`)).join("|")}@${op}`)(op, gp);
            Zp !== pp && (pp = Zp, (0, Dp.unstable_batchedUpdates)((() => {
              Bp(op), ip(gp)
            }))), hz(Up.current)
          };
          op(), rp.current = op;
          const gp = requestAnimationFrame(op),
            Zp = setInterval(op, 150);
          return () => {
            rp.current = null, cancelAnimationFrame(gp), clearInterval(Zp), hz(null)
          }
        }), [dp]), (0, Wp.useLayoutEffect)((() => {
          if (!dp) return;
          if (0 === Op.length) return void hz(null);
          const pp = Ez(Up.current);
          pp === Cp ? hz(Up.current) : ip(pp)
        }), [dp, Op, Cp]), dp && 0 !== Op.length ? (0, wp.jsx)("div", {
          ref: Up,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Cp ? void 0 : {
            bottom: Cp
          },
          "aria-hidden": !0,
          children: Op.map((op => (0, wp.jsxs)("div", {
            className: "PadButtonHint",
            children: [op.glyphs.map((pp => (0, wp.jsx)(FT, {
              glyph: pp,
              className: "PadButtonHintGlyph"
            }, pp))), (0, wp.jsx)("span", {
              children: pp(op.labelKey)
            })]
          }, op.labelKey)))
        }) : null
      };
    var ez = gp(2353);
    const fz = [Np.c, "label", "[data-pad-slider]"].join(","),
      Kz = "data-pad-cursor-probe",
      Nz = pp => {
        var op;
        const gp = (pp => {
          const op = [];
          for (let Zp = pp; Zp && Zp !== document.body && Zp !== document.documentElement && (op.push(Zp), !(op.length > 8)); Zp = Zp.parentElement);
          const gp = document.documentElement.classList.contains(jp.s) ? op[op.length - 1] : void 0;
          null === gp || void 0 === gp || gp.setAttribute(Kz, "");
          try {
            return op.map((pp => ({
              element: pp,
              cursor: getComputedStyle(pp).cursor
            })))
          } finally {
            null === gp || void 0 === gp || gp.removeAttribute(Kz)
          }
        })(pp);
        if ("pointer" !== (null === (op = gp[0]) || void 0 === op ? void 0 : op.cursor)) return null;
        let Zp = 0;
        for (; Zp + 1 < gp.length && "pointer" === gp[Zp + 1].cursor;) Zp++;
        return gp[Zp].element
      },
      pO = (pp, op, gp, Zp) => {
        const Tp = Zp.root.contains(pp) ? Zp.root : null;
        for (let zp = pp; zp && zp !== document.body && zp !== document.documentElement; zp = zp.parentElement) {
          if (zp instanceof HTMLElement && yp(zp, op) && Mp(zp, op, gp)) return zp;
          if (zp === Tp) break
        }
        return "home" === Zp.layer.kind || "gamePage" === Zp.layer.kind ? ((pp, op) => {
          const gp = document.scrollingElement;
          return gp instanceof HTMLElement && ![document.documentElement, document.body].some((op => {
            const gp = getComputedStyle(op),
              Zp = "y" === pp ? gp.overflowY : gp.overflowX;
            return "hidden" === Zp || "clip" === Zp
          })) && Mp(gp, pp, op) ? gp : null
        })(op, gp) : null
      };
    const oO = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Cp.b)(qp.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const pp = lp.b.register({
              name: "cursor",
              isActive: () => "cursor" === JZ(),
              onFrame: pp => {
                this.onFrame(pp)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: pp => (0, lp.d)(pp) || pp === (0, Ip.i)("menuConfirm") && (0, Qp.K)((0, jp.b)())
            }),
            op = (0, jZ.h)((pp => {
              const op = pp.getRoot();
              op && this.layerPoints.delete(op), op === this.layerRoot && (this.layerRoot = null)
            })),
            gp = Bp.e.subscribe("appManagerUpdated|activeInputDevice", (pp => {
              "gamepad" !== pp && this.active && !this.hidden && this.hide()
            }));
          return () => {
            pp(), op(), Bp.e.unsubscribe(gp), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, jp.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Zl()
        }
        activate(pp) {
          this.active = !0, this.hidden = !1;
          const op = FZ();
          !op || op.root && op.root !== pp.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(pp), this.jumpTo(op.point))
        }
        jumpTo(pp) {
          this.state = {
            x: pp.x,
            y: pp.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Zl())
        }
        onFrame(pp) {
          const op = (0, jZ.e)();
          if (!op) return;
          if (this.active || this.activate(op), this.followPage(op)) return;
          this.followLayer(op);
          const gp = pp.wokeDevice ? (0, jp.b)() : null;
          if (gp && this.jumpTo(gp), !(0, jp.i)()) return void this.hide();
          const Zp = (0, Ip.i)("menuToggleCursor");
          if (pp.wasPressed(Zp)) return lp.b.consumeButton(Zp), void RZ(this.getHandoff(null));
          if (this.handBackToFocus(pp)) return;
          const Tp = (0, Ip.i)("menuConfirm"),
            zp = (0, Ip.i)("menuSecondary");
          if (pp.wasPressed((0, Ip.i)("menuBack"))) return (0, Qp.n)(op.root) || (0, Qp.h)(op.root) || (0, jZ.b)(), void this.Zl();
          if (BZ(null, pp, op)) return pp.wasReleased(Tp) && this.press && (this.updateHit(!1), this.updateConfirm(pp, Tp)), void this.Zl();
          if (document.pointerLockElement) return void this.hide();
          const Op = LZ() ? {
              x: 0,
              y: 0
            } : (pp => {
              const op = (pp, op) => (pp ? 1 : 0) - (op ? 1 : 0);
              return {
                x: op(pp.isHeld("Right"), pp.isHeld("Left")),
                y: op(pp.isHeld("Down"), pp.isHeld("Up"))
              }
            })(pp),
            Dp = (0, bp.j)().moveDeadzone,
            ap = ((pp, op) => {
              const gp = (0, qp.i)(pp, Vp(op));
              return Math.hypot(gp.x, gp.y)
            })(pp.leftStick, Dp) > 0 || 0 !== Op.x || 0 !== Op.y;
          if (this.hidden) {
            const op = pp.wasPressed(Tp),
              gp = pp.wasPressed(zp);
            if (!ap && !Rp(pp.rightStick) && !op && !gp && !pp.wokeDevice) return void this.Zl();
            if (this.hidden = !1, this.updateHit(!1), op || gp) return op && (this.press = {
              kind: "ignored"
            }, pp.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Zl()
          }
          this.movePendingPageStart(ap);
          const Bp = this.getPoint();
          this.state = Sp(this.state, {
            stick: pp.leftStick,
            moveDeadzone: Dp,
            dpad: Op,
            dtMs: pp.dtMs,
            cursorSpeedPercent: (0, bp.j)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Cp = this.state.x !== Bp.x || this.state.y !== Bp.y,
            ip = [Tp, zp].some((op => pp.wasPressed(op) || pp.wasReleased(op)));
          (Cp || ip || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Cp), this.updateConfirm(pp, Tp), this.updateSecondary(pp, zp), this.updateScroll(pp, op), this.Zl()
        }
        followPage(pp) {
          const op = "home" === pp.layer.kind || "gamePage" === pp.layer.kind,
            gp = this.page;
          if (this.page = op ? {
              key: (0, jZ.o)(pp.layer),
              root: pp.root
            } : null, !this.page || !gp || gp.root !== pp.root || gp.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(pp), "hybrid" === SZ()) return dZ = null, UZ = null, VZ.lock(), !0;
          const {
            key: Zp
          } = this.page;
          return this.pendingPageStart = {
            root: pp.root,
            key: Zp,
            returning: oT.notePageEnteredByCursor(Zp),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(pp) {
          const op = this.pendingPageStart;
          if (!op) return;
          if (pp || op.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const gp = op.returning ? oT.recallStop(op.root, op.key) : null;
          if (!gp && op.returning && performance.now() - op.enteredAtMs < 1e3) return;
          const Zp = null !== gp && void 0 !== gp ? gp : oT.pickInitial(op.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: op.enteredAtMs
          });
          Zp && (this.pendingPageStart = null, this.jumpTo((0, Qp.B)(Zp)))
        }
        setLayer(pp) {
          this.layerRoot = pp.root, this.layerOrder = pp.order
        }
        followLayer(pp) {
          var op;
          if (pp.root === this.layerRoot) return;
          null !== (op = this.layerRoot) && void 0 !== op && op.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const gp = this.layerPoints.get(pp.root),
            Zp = gp && pp.order <= this.layerOrder ? gp : oT.getLayerStartPoint(pp.root);
          this.setLayer(pp), this.jumpTo(Zp)
        }
        getHandoff(pp) {
          var op;
          return {
            point: this.getPoint(),
            element: null !== (op = this.interactive) && void 0 !== op ? op : this.findDraggedSliderNearby(),
            direction: pp
          }
        }
        findDraggedSliderNearby() {
          const pp = this.draggedSlider;
          if (null === pp || void 0 === pp || !pp.isConnected) return null;
          const op = pp.getBoundingClientRect(),
            {
              y: gp
            } = this.getPoint();
          return gp >= op.top - 40 && gp <= op.bottom + 40 ? pp : null
        }
        handBackToFocus(pp) {
          if (!LZ()) return !1;
          const op = qp.z.find((op => pp.wasPressed(op)));
          return !!op && (gp = this.getHandoff(op), dZ = CZ(gp), UZ = null, VZ.lock(), lp.b.handOffHeldInput(), !0);
          var gp
        }
        getAssistContext() {
          const pp = this.interactive;
          if (null === pp || void 0 === pp || !pp.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const op = pp.getBoundingClientRect();
          if (op.width > .4 * window.innerWidth || op.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const gp = (0, bp.j)().cursorMagnetism && !(0, ez.d)(pp) && !pp.closest("[data-pad-slider]"),
            Zp = this.magnet && this.magnet !== pp && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : op;
          return {
            overInteractive: !0,
            magnetTarget: gp ? {
              x: Zp.left + Zp.width / 2,
              y: Zp.top + Zp.height / 2
            } : null
          }
        }
        updateHit(pp) {
          this.lastHitTestMs = performance.now();
          const op = this.getPoint(),
            gp = document.elementFromPoint(op.x, op.y),
            Zp = gp && !(0, Up.n)(gp) && (pp => {
              var op;
              const gp = (0, jZ.e)();
              return !(gp && !gp.root.contains(pp) && !pp.closest(".tooltip-container")) || !(null !== (op = document.getElementById("root")) && void 0 !== op && op.contains(pp))
            })(gp) ? gp : null;
          if (Zp !== this.hit) return (0, Qp.s)(this.hit, Zp, op), this.hit = Zp, void this.setInteractive(Zp ? (pp => {
            const op = pp.closest(fz);
            if (op) {
              var gp, Zp;
              const pp = null !== (gp = null === (Zp = op.parentElement) || void 0 === Zp ? void 0 : Zp.closest("[data-pad-focusable]")) && void 0 !== gp ? gp : op;
              return (0, Np.s)(pp) ? {
                element: null,
                magnet: null
              } : {
                element: pp,
                magnet: op
              }
            }
            const Tp = Nz(pp);
            return {
              element: Tp,
              magnet: Tp
            }
          })(Zp) : {
            element: null,
            magnet: null
          });
          pp && Zp && (0, Qp.s)(Zp, Zp, op)
        }
        setInteractive(pp) {
          let {
            element: op,
            magnet: gp
          } = pp;
          this.interactive = op, this.magnet = gp
        }
        clearHover() {
          this.hit && (0, Qp.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const pp = this.hit;
          if (!pp || (0, Qp.I)(pp)) return {
            kind: "ignored"
          };
          const op = (0, nZ.d)(pp),
            gp = pp.closest("[data-pad-slider]");
          return op && gp ? {
            kind: "slider",
            slider: gp,
            adjuster: op
          } : ((0, Qp.u)(pp, this.getPoint()), {
            kind: "pointer",
            target: pp
          })
        }
        applySliderFraction(pp) {
          var op;
          const gp = pp.slider.getBoundingClientRect(),
            Zp = gp.height > gp.width,
            Tp = null === (op = pp.slider.querySelector("[data-pad-slider-handle]")) || void 0 === op ? void 0 : op.getBoundingClientRect(),
            zp = Tp ? Zp ? Tp.height : Tp.width : 0,
            Op = (Zp ? gp.height : gp.width) - zp;
          if (Op <= 0) return;
          const Dp = Zp ? gp.bottom - zp / 2 - this.state.y : this.state.x - gp.left - zp / 2;
          pp.adjuster.setFraction(Math.max(0, Math.min(1, Dp / Op)))
        }
        updateConfirm(pp, op) {
          pp.wasPressed(op) && (this.press = pp.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const gp = this.press;
          if (!gp) return;
          if (pp.isHeld(op)) return "slider" === gp.kind && this.applySliderFraction(gp), void this.updateRepeat();
          this.press = null;
          const Zp = this.repeated;
          if (this.endRepeat(), !pp.wasReleased(op)) return void this.endPressWithoutClick(gp);
          const Tp = this.getPoint(),
            zp = this.hit;
          if ("slider" === gp.kind && gp.adjuster.endDrag(), "pointer" === gp.kind) {
            const pp = null !== zp && void 0 !== zp ? zp : gp.target.isConnected ? gp.target : null;
            pp && (0, Qp.x)(pp, Tp);
            const op = zp && gp.target.isConnected && !Zp ? ((pp, op) => {
              for (let gp = pp; gp; gp = gp.parentElement)
                if (gp.contains(op)) return gp;
              return null
            })(gp.target, zp) : null;
            op && (oT.noteCursorActivation(op), (0, Up.h)(op, new MouseEvent("click", (0, Qp.T)(Tp, 0, 0))), (0, Qp.l)(op), (0, Qp.P)(op) && (0, Qp.O)(op))
          }
        }
        beginRepeat() {
          var pp, op, gp;
          const Zp = null !== (pp = null === (op = this.hit) || void 0 === op ? void 0 : op.closest("[data-pad-repeat]")) && void 0 !== pp ? pp : null;
          this.repeatStop = Zp, this.repeatKey = null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.getAttribute("data-pad-repeat")) && void 0 !== gp ? gp : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const pp = this.repeatStop;
          if (!pp) return;
          const op = this.hit;
          pp.isConnected && !(0, Np.s)(pp) && pp.getAttribute("data-pad-repeat") === this.repeatKey && op && pp.contains(op) ? pp.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, oT.noteCursorActivation(pp), (0, Up.h)(pp, new MouseEvent("click", (0, Qp.T)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(pp) {
          "slider" === pp.kind && pp.adjuster.endDrag(), "pointer" === pp.kind && pp.target.isConnected && (0, Qp.x)(pp.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(pp, op) {
          pp.wasPressed(op) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !pp.isHeld(op) && (this.secondaryArmed = !1, pp.wasReleased(op) && this.hit && (0, Qp.o)(this.hit, this.getPoint(), 2))
        }
        updateScroll(pp, op) {
          const gp = Fp(pp.rightStick, pp.dtMs);
          if (0 === gp.x && 0 === gp.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + gp.x,
            y: this.scrollRemainder.y + gp.y
          };
          const Zp = Math.trunc(this.scrollRemainder.x),
            Tp = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Zp,
            y: this.scrollRemainder.y - Tp
          };
          const zp = this.hit;
          if (!zp) return;
          let Op = !1;
          if (0 !== Tp) {
            const pp = pO(zp, "y", Tp > 0 ? 1 : -1, op);
            pp && (pp.scrollBy({
              top: Tp,
              behavior: "instant"
            }), Op = !0)
          }
          if (0 !== Zp) {
            const pp = pO(zp, "x", Zp > 0 ? 1 : -1, op);
            pp && (pp.scrollBy({
              left: Zp,
              behavior: "instant"
            }), Op = !0)
          }
          Op && (this.lastHitTestMs = -1 / 0)
        }
        Zl() {
          hp.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      gO = () => {
        const pp = (0, Wp.useMemo)((() => new Yp), []),
          op = (0, jp.x)();
        return (0, Wp.useEffect)((() => {
          if (!op) return;
          let gp = 0,
            Zp = {
              of: null,
              atMs: 0,
              list: []
            };
          const Tp = document.getElementsByClassName(kZ),
            zp = pp => {
              for (const op of [...Tp]) op !== pp && op.classList.remove(kZ)
            },
            Op = () => {
              var op;
              gp = requestAnimationFrame(Op);
              const Tp = (() => {
                const pp = oT.getFocused();
                if (oT.isActive() && null !== pp && void 0 !== pp && pp.isConnected) return pp;
                const op = oO.getHighlighted();
                return null !== op && void 0 !== op && op.isConnected ? op : null
              })();
              zp(Tp), Tp && !Tp.classList.contains(kZ) && Tp.classList.add(kZ);
              const Dp = null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.closest("[data-pad-reticle-box]")) && void 0 !== op ? op : Tp;
              pp.show(Dp ? ((pp, op) => {
                let gp = pp.left,
                  Zp = pp.top,
                  Tp = pp.right,
                  zp = pp.bottom;
                for (const Op of op) {
                  if (!Op) continue;
                  const pp = Xp(Op);
                  gp = Math.max(gp, pp.left), Zp = Math.max(Zp, pp.top), Tp = Math.min(Tp, pp.right), zp = Math.min(zp, pp.bottom)
                }
                return Tp <= gp || zp <= Zp ? null : {
                  left: gp,
                  top: Zp,
                  width: Tp - gp,
                  height: zp - Zp
                }
              })(Dp.getBoundingClientRect(), (pp => {
                const op = performance.now();
                return (Zp.of !== pp || op - Zp.atMs > 500) && (Zp = {
                  of: pp,
                  atMs: op,
                  list: [sp(pp, "y"), sp(pp, "x")]
                }), Zp.list
              })(Dp)) : null)
            };
          return gp = requestAnimationFrame(Op), () => {
            cancelAnimationFrame(gp), zp(null), pp.hide()
          }
        }), [op, pp]), (0, wp.jsx)(xp, {
          placer: pp,
          className: "PadFocusRing"
        })
      },
      ZO = (pp, op) => {
        pp.style.transform = `translate3d(${op.x}px, ${op.y}px, 0)`, pp.classList.toggle("Visible", op.visible), pp.classList.toggle("Pressed", op.pressed)
      },
      TO = () => {
        const pp = (0, Wp.useRef)(null);
        return (0, Wp.useEffect)((() => {
          const op = hp.subscribe((op => {
            pp.current && ZO(pp.current, op)
          }));
          return pp.current && ZO(pp.current, hp.get()), op
        }), []), (0, wp.jsx)("div", {
          ref: pp,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, wp.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      zO = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      OO = "PadOverThirdParty",
      DO = new Set(zO.map((pp => pp.id))),
      aO = () => {
        const pp = zO.map((pp => {
            let {
              id: op,
              find: gp,
              startSelectors: Zp
            } = pp;
            return (0, jZ.l)({
              id: op,
              kind: "popup",
              getRoot: () => {
                const pp = gp(),
                  op = pp ? ((pp, op) => {
                    var gp;
                    for (const Zp of op) {
                      const op = pp.querySelector(Zp);
                      if (op) return op
                    }
                    return null !== (gp = [...pp.querySelectorAll("button")].find((pp => !pp.matches(".fc-cta-consent")))) && void 0 !== gp ? gp : null
                  })(pp, Zp) : null;
                if (pp && op && !op.hasAttribute("data-pad-default-focus")) {
                  for (const op of pp.querySelectorAll("[data-pad-default-focus]")) op.removeAttribute("data-pad-default-focus");
                  for (const op of pp.querySelectorAll("[data-pad-hint-bar-avoid]")) op.removeAttribute("data-pad-hint-bar-avoid");
                  op.setAttribute("data-pad-default-focus", ""), ((pp, op) => {
                    let gp = pp;
                    for (let Zp = pp.parentElement; Zp && op.contains(Zp) && !(Zp.getBoundingClientRect().height >= window.innerHeight / 2); Zp = Zp.parentElement) gp = Zp;
                    return gp
                  })(op, pp).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return pp
              },
              close: null,
              memoryKey: null
            })
          })),
          op = document.documentElement,
          gp = Op.c.onFrame((() => {
            const pp = (0, jp.i)() ? (0, jZ.e)() : null,
              gp = !!pp && (Zp = pp.layer, DO.has(Zp.id));
            var Zp;
            op.classList.contains(OO) !== gp && op.classList.toggle(OO, gp)
          }));
        return () => {
          for (const op of pp) op();
          gp(), op.classList.remove(OO)
        }
      },
      BO = "PadLargePointer",
      IO = () => {
        (0, Wp.useEffect)((() => {
          const pp = (0, Up.m)(document.body),
            op = oT.install(),
            gp = oO.install(),
            Zp = aO();
          return () => {
            pp(), op(), gp(), Zp()
          }
        }), []);
        const {
          largePointer: pp
        } = (0, bp.t)(), op = (0, cz.w)() && pp;
        return (0, Wp.useEffect)((() => {
          if (op) return document.documentElement.classList.add(BO), () => {
            document.documentElement.classList.remove(BO)
          }
        }), [op]), (0, Dp.createPortal)((0, wp.jsxs)(wp.Fragment, {
          children: [(0, wp.jsx)(tz, {}), (0, wp.jsx)(gO, {}), (0, wp.jsx)(TO, {})]
        }), document.body)
      };
    var lO = gp(11729),
      bO = gp(11755),
      jO = gp(11741);
    gp(11799);
    const qO = (pp, op) => {
        const [gp, Zp] = (0, Wp.useState)(!1), [Tp, zp] = (0, Wp.useState)(null), Op = (0, Wp.useRef)(null), Dp = (0, Wp.useCallback)((pp => {
          Op.current = pp, zp(pp)
        }), []), ap = (0, Wp.useCallback)((() => {
          Zp(!1), Dp(null)
        }), [Dp]), Ip = (0, Wp.useCallback)((() => {
          Zp(!0)
        }), []), lp = (0, Wp.useCallback)(((pp, op) => {
          Dp((0, jO.B)(pp, op, Op.current))
        }), [Dp]);
        return (0, Wp.useLayoutEffect)((() => (op(gp), (0, Gz.v)(pp, gp), Bp.e.Zl(Gz.p), () => {
          op(!1), (0, Gz.v)(pp, !1), Bp.e.Zl(Gz.p)
        })), [gp, pp, op]), (0, rT.f)("appManagerUpdated|activeInputDevice", (pp => {
          "gamepad" !== pp && ap()
        })), (0, rT.f)("appManagerUpdated|gameState", (pp => {
          "inGame" !== pp && ap()
        })), (0, rT.f)("appManagerUpdated|menuStack", (() => {
          (0, lg.r)() && ap()
        })), {
          open: gp,
          picked: Tp,
          pickedRef: Op,
          show: Ip,
          aim: lp,
          close: ap
        }
      },
      CO = pp => {
        let {
          className: op,
          slotCount: gp,
          picked: Zp,
          slotLabel: Tp,
          renderSlot: zp,
          centre: Op
        } = pp;
        const Dp = Array.from({
          length: gp
        }, ((pp, op) => op));
        return (0, wp.jsx)("div", {
          className: Gp()("EmoteWheelOverlay PadRadialWheel", op),
          children: (0, wp.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * jO.p + "rem",
              height: 2 * jO.p + "rem"
            },
            children: [(0, wp.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${jO.l} ${jO.l}`,
              children: [Dp.map((pp => (0, wp.jsx)("path", {
                d: (0, jO.t)(pp, gp, jO.h, jO.j, jO.k),
                className: Gp()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: pp === Zp
                }),
                "aria-label": Tp(pp)
              }, pp))), (0, wp.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: jO.h,
                cy: jO.h,
                r: jO.k
              }), (0, wp.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: jO.h,
                cy: jO.h,
                r: jO.j
              }), null !== Zp && (0, wp.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, jO.t)(Zp, gp, jO.h, jO.j, jO.k)
              })]
            }), Dp.map((pp => {
              const op = (0, jO.y)(pp, gp);
              return (0, wp.jsx)("div", {
                className: Gp()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: pp === Zp
                }),
                style: {
                  left: `calc(50% + ${jO.e*Math.cos(op)}rem)`,
                  top: `calc(50% + ${jO.e*Math.sin(op)}rem)`
                },
                "aria-hidden": !0,
                children: zp(pp)
              }, pp)
            })), (0, wp.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Op
            })]
          })
        })
      },
      iO = lz.f.length,
      UO = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = qO("chat", wg.o), gp = (0, Az.p)();
        return (0, rT.f)(wg.l, (() => {
          op.open || (0, lO.f)() || (0, bO.q)() || "inGame" !== ap.b.get("gameState") || (0, lg.r)() || !(0, cg.c)() || op.show()
        })), (0, rT.f)(wg.f, (pp => {
          op.open && op.aim(pp, iO)
        })), (0, rT.f)(wg.i, (() => {
          var pp;
          if (!op.open) return;
          const Zp = op.pickedRef.current;
          null !== Zp ? lz.h.claim(performance.now()) && (op.close(), null === (pp = (0, cg.c)()) || void 0 === pp || pp.sendLine(gp[Zp])) : op.close()
        })), (0, rT.f)(wg.h, op.close), op.open ? (0, wp.jsx)(CO, {
          className: "QuickChatWheel",
          slotCount: iO,
          picked: op.picked,
          slotLabel: pp => gp[pp],
          renderSlot: pp => gp[pp],
          centre: null !== op.picked ? gp[op.picked] : pp("controller:quickChatPick")
        }) : null
      },
      rO = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = qO("actionButton", bO.s), [gp, Zp] = (0, Wp.useState)([]);
        if ((0, rT.f)(bO.k, (pp => {
            op.open || (0, lO.f)() || (0, wg.e)() || "inGame" !== ap.b.get("gameState") || (0, lg.r)() || (Zp(pp), op.show())
          })), (0, rT.f)(bO.c, (pp => {
            op.open && op.aim(pp, gp.length)
          })), (0, rT.f)(bO.h, (() => {
            if (!op.open) return;
            const pp = op.pickedRef.current;
            op.close(), null !== pp && Bp.e.Zl(bO.o, gp[pp])
          })), (0, rT.f)(bO.d, op.close), !op.open) return null;
        const zp = null !== op.picked ? gp[op.picked] : null;
        return (0, wp.jsx)(CO, {
          className: "ActionWheel",
          slotCount: gp.length,
          picked: op.picked,
          slotLabel: op => {
            const Zp = gp[op];
            return "reload" === Zp.kind ? pp("controller:gameplayReload") : "customButton" === Zp.kind ? Zp.description || Zp.icon : "touchButton" === Zp.kind && "string" === typeof Zp.label ? Zp.label : ""
          },
          renderSlot: pp => (0, wp.jsx)(yT, {
            action: gp[pp]
          }),
          centre: zp ? (0, wp.jsx)(yT, {
            action: zp
          }) : pp("controller:actionWheelPick")
        })
      };
    var dO = gp(106);
    const VO = () => ((0, Wp.useEffect)((() => {
        var pp, op;
        const gp = (0, Up.m)(document.getElementById("root")),
          Zp = (0, jp.c)(),
          Tp = (() => {
            const pp = [Bp.e.subscribe(TT.e, (() => {
                aT("blockBreak")
              })), Bp.e.subscribe("damagedByOtherPlayer", (0, ZT.f)((() => {
                aT("damage")
              }))), Bp.e.subscribe("yourAttackHit", (0, ZT.f)((pp => {
                let {
                  hitSelf: op
                } = pp;
                op || aT("hit")
              })))],
              op = Op.c.onActivePadChanged((pp => {
                pp && aT("connect")
              }));
            return () => {
              for (const op of pp) Bp.e.unsubscribe(op);
              op()
            }
          })(),
          zp = (() => {
            const pp = new qT({
              getVisitId: jT.getVisitSessionId,
              peekVisitId: jT.peekVisitSessionId,
              readReportedVisitId: () => {
                const pp = bT.n.getItem(CT);
                return "string" === typeof pp ? pp : null
              },
              writeReportedVisitId: pp => {
                bT.n.setItem(CT, pp)
              },
              isPadActive: jp.i,
              getPadFamily: () => {
                var pp, op;
                return null !== (pp = null === (op = Op.c.getActivePad()) || void 0 === op ? void 0 : op.family) && void 0 !== pp ? pp : null
              },
              canReport: IT.isBloxdGa4Ready,
              getInputType: lT.e,
              bl: IT.logControllerUsedToGtag
            });
            let op = 0,
              gp = null;
            const Zp = Tp => {
                null === gp && ("notReady" !== pp.check(Tp) || null !== gp || op >= 20 || (op++, gp = setTimeout((() => {
                  gp = null, Zp(!1)
                }), 3e3)))
              },
              Tp = Bp.e.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Zp(!0)
              })),
              zp = (0, jT.onVisitStarted)((() => {
                op = 0, Zp(!0)
              }));
            return () => {
              Bp.e.unsubscribe(Tp), zp(), null !== gp && clearTimeout(gp)
            }
          })(),
          Dp = Op.c.onFrame(((pp, op, gp) => {
            const Zp = (0, jp.q)(pp, gp);
            lp.b.dispatch(pp, op, Zp)
          }));
        let Ip = null !== (pp = null === (op = Op.c.getActivePad()) || void 0 === op ? void 0 : op.family) && void 0 !== pp ? pp : null;
        const qp = Op.c.onActivePadChanged((pp => {
            var op, gp;
            (lp.b.reset(), (0, jp.t)(), Bp.e.Zl(Op.b, pp), (null !== (op = null === pp || void 0 === pp ? void 0 : pp.family) && void 0 !== op ? op : null) !== Ip) && (Ip = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.family) && void 0 !== gp ? gp : null, Bp.e.Zl(bp.d, (0, bp.j)()));
            !pp && (0, jp.i)() && (0, jp.u)(ap.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Cp = () => {
            "visible" !== document.visibilityState && lp.b.clear()
          },
          ip = () => {
            lp.b.clear()
          };
        document.addEventListener("visibilitychange", Cp), window.addEventListener("blur", ip), Op.c.start(), (0, BT.k)();
        const rp = null;
        return () => {
          gp(), Zp(), Tp(), zp(), Dp(), qp(), document.removeEventListener("visibilitychange", Cp), window.removeEventListener("blur", ip), Op.c.stop(), null === rp || void 0 === rp || rp()
        }
      }), []), (0, wp.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, wp.jsx)(XT, {}), (0, wp.jsx)(uT, {}), (0, wp.jsx)(YT, {}), (0, wp.jsx)(mz, {}), (0, wp.jsx)(IO, {}), (0, wp.jsx)(UO, {}), (0, wp.jsx)(rO, {})]
      })),
      vO = () => dO.featureFlags.useControllerSupport ? (0, wp.jsx)(VO, {}) : null;
    var SO = gp(11114),
      RO = gp(11806);
    const FO = new Set(BT.h),
      AO = pp => `${RO.j}${(0,bp.n)()}/${pp}`,
      yO = pp => {
        if (!(0, RO.f)(pp)) return null;
        const [op, gp] = pp.slice(RO.j.length).split("/");
        return (0, SO.g)(op) && FO.has(gp) ? (0, BT.f)(op, gp) : null
      };
    var sO = gp(11810);
    const JO = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, jp.x)(), {
          gameState: gp,
          isUiHidden: Zp
        } = (0, ap.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: zp,
          sneakMode: Op
        } = (0, bp.t)(), [Dp, Bp] = (0, Wp.useState)(sO.b);
        return (0, rT.f)(nT.q, Bp), op && !Zp && "inGame" === gp && Dp ? (0, wp.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!zp && (0, wp.jsx)(FT, {
            glyph: (0, Ip.i)("toggle" === Op ? "sneak" : "sneakToggle")
          }), (0, wp.jsx)("span", {
            children: pp("controller:gameplaySneaking")
          })]
        }) : null
      },
      LO = 12,
      kO = pp => {
        let {
          trigger: op,
          className: gp,
          children: Zp
        } = pp;
        const Tp = (0, Wp.useRef)(null);
        return (0, Wp.useEffect)((() => {
          let pp = 0;
          const gp = sp(op, "y"),
            Zp = () => {
              pp = requestAnimationFrame(Zp);
              const zp = Tp.current;
              if (!zp || null === op || void 0 === op || !op.isConnected) return;
              const {
                left: Op,
                top: Dp
              } = function(pp, op, gp) {
                let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const zp = pp.left + pp.width / 2,
                  Op = Math.max(LO, gp.width - LO - op.width),
                  Dp = Math.min(Math.max(zp - op.width / 2, LO), Op),
                  ap = gp.height - Zp;
                let Bp = 0,
                  Ip = ap;
                if (Tp) {
                  const pp = Math.max(0, Tp.top),
                    Zp = Math.min(ap, Tp.bottom);
                  Zp - pp >= Math.max(gp.height / 2, op.height + 24) && (Bp = pp, Ip = Zp)
                }
                const lp = pp.top + pp.height / 2 < (Bp + Ip) / 2 ? Ip - LO - op.height : Bp + LO;
                return {
                  left: Dp,
                  top: Math.max(LO, lp)
                }
              }(op.getBoundingClientRect(), {
                width: zp.offsetWidth,
                height: zp.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Yz)) || 0, null !== gp && void 0 !== gp && gp.isConnected ? gp.getBoundingClientRect() : null);
              zp.style.transform = `translate3d(${Math.round(Op)}px, ${Math.round(Dp)}px, 0)`, zp.style.visibility = "visible"
            };
          return Zp(), () => {
            cancelAnimationFrame(pp)
          }
        }), [op]), (0, wp.jsx)("div", {
          ref: Tp,
          className: gp,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Zp
        })
      };
    var MO = gp(1875),
      nO = gp(11813),
      XO = gp(1954),
      mO = gp(4286),
      WO = gp(11817),
      cO = gp(11819);
    const GO = {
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
      wO = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, jp.x)(), gp = (0, nO.d)(), Zp = (0, wT.h)("_tasks"), zp = (0, wT.h)("_availableLeaderboards");
        if (!op) return null;
        const Op = (pp => {
          let {
            hasShop: op,
            hasTasksOrLeaderboards: gp,
            canInvite: Zp
          } = pp;
          const Tp = [];
          return op && Tp.push("shop"), gp && Tp.push("tasks"), Zp && Tp.push("invite"), Tp.push("leave"), Tp
        })({
          hasShop: gp,
          hasTasksOrLeaderboards: !(!Zp && !zp),
          canInvite: (0, mO.b)()
        });
        return (0, wp.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Op.map((op => {
            const {
              icon: gp,
              labelKey: Zp
            } = GO[op], Tp = "leave" === op ? XO.T : XO.d;
            return (0, wp.jsx)(Tp, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (pp => {
                  switch (pp) {
                    case "shop":
                      return Bp.e.Zl(cO.i), void bg.b.openPage(Ig.t.SHOP);
                    case "tasks":
                      return void bg.b.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, mO.g)();
                    case "leave":
                      (0, WO.e)()
                  }
                })(op)
              },
              children: (0, wp.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, wp.jsx)(MO.e, {
                  name: gp
                }), (0, wp.jsx)("span", {
                  children: pp(Zp)
                })]
              })
            }, op)
          }))
        })
      };
    var PO = gp(2573);
    const HO = qp.y,
      uO = ["forward", "backward", "left", "right", "sprint"],
      YO = pp => pp.ctrlKey || pp.altKey || "Alt" === pp.key || "ArrowUp" === pp.key || "ArrowDown" === pp.key || "Tab" === pp.code || "/" === pp.key || "Slash" === pp.code;
    class xO {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(qp.U).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(pp) {
        this.armed = pp
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || op ? !pp.repeat && this.swallowedKeys.delete(pp.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(pp.code),
          continues: !1
        } : "Escape" === pp.key || pp.repeat && !this.swallowedKeys.has(pp.code) ? {
          swallow: !1,
          continues: !1
        } : gp ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(pp.code), {
          swallow: !0,
          continues: (0, jp.e)(pp)
        })
      }
      onKeyUp(pp) {
        return this.swallowedKeys.delete(pp.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Tp = (0, qp.s)(pp.values, this.previousHeld),
          zp = null === gp ? -1 : (0, qp.m)(gp),
          Op = zp >= 0 && Tp[zp] && !this.previousHeld[zp],
          Dp = Tp.some(((pp, op) => pp && !this.previousHeld[op] && op !== zp)),
          ap = Math.hypot(pp.leftStick.x, pp.leftStick.y) >= HO,
          Bp = Math.hypot(pp.rightStick.x, pp.rightStick.y) >= HO,
          Ip = ap && !this.leftStickWasPressed || Bp && !this.rightStickWasPressed;
        this.previousHeld = Tp, this.leftStickWasPressed = ap, this.rightStickWasPressed = Bp;
        let lp = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, lp = !0);
        const bp = !op && Op && !Zp,
          jp = !bp && this.armed && !op && (Dp || Ip);
        return (bp || jp) && (this.consumeNextFrame = !0, this.consumeAfterContinue = jp, lp = !0), {
          continues: jp,
          back: bp,
          consumeHeld: lp
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const QO = new Set([...PO.j, ...PO.E]),
      EO = pp => ((pp, op, gp) => {
        const Zp = Object.keys(op).filter((Zp => !gp.has(Zp) && op[Zp].includes(pp)));
        return Zp.length > 0 && Zp.every((pp => uO.includes(pp)))
      })(pp, PO.x, QO),
      hO = (pp, op, gp) => {
        const Zp = new xO,
          Tp = pp => {
            if (!pp.isTrusted) return;
            const {
              swallow: gp,
              continues: Tp
            } = Zp.onKeyDown(pp, !(0, jp.C)(pp) || (0, gT.j)() || (0, lg.r)(), EO(pp.code));
            gp && (pp.stopImmediatePropagation(), YO(pp) && pp.preventDefault()), Tp && ((0, jp.u)("keyboardMouse"), op())
          },
          zp = pp => {
            pp.isTrusted && Zp.onKeyUp(pp) && (pp.stopImmediatePropagation(), YO(pp) && pp.preventDefault())
          },
          Dp = () => {
            Zp.forgetKeys()
          };
        window.addEventListener("keydown", Tp, !0), window.addEventListener("keyup", zp, !0), window.addEventListener("blur", Dp);
        const ap = Op.c.onFrame((pp => {
            const Tp = lp.b.getActiveConsumerName(),
              zp = gp(),
              Op = zp ? (0, Ip.i)("menuBack") : null,
              Dp = null !== Tp && "gameplay" !== Tp,
              {
                continues: ap,
                back: Bp,
                consumeHeld: qp
              } = Zp.onPadFrame(pp, Dp, Op, (0, jp.m)(pp));
            if (qp) {
              const pp = (0, bp.j)().swapSticks ? "right" : "left";
              lp.b.consumeAllHeld(Zp.consumeLeavesMoveStick() ? pp : null)
            }
            Bp ? null === zp || void 0 === zp || zp() : ap && op()
          })),
          Bp = (0, gT.n)(`pressToContinue:${pp}`, (() => Zp.blocksGameplay()));
        return {
          setArmed: pp => {
            Zp.setArmed(pp)
          },
          dispose: () => {
            window.removeEventListener("keydown", Tp, !0), window.removeEventListener("keyup", zp, !0), window.removeEventListener("blur", Dp), ap(), Bp()
          }
        }
      };
    var tO = gp(9338),
      eO = gp(6188),
      fO = gp(5319),
      KO = gp(11119);
    const NO = pp => {
        let {
          text: op
        } = pp;
        return (0, wp.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: op
        })
      },
      pD = pp => {
        let {
          label: op,
          hint: gp,
          options: Zp,
          value: zp,
          onChange: Op
        } = pp;
        const {
          t: Dp
        } = (0, Tp.D)();
        return (0, wp.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, wp.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, wp.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, wp.jsx)("div", {
                className: "SliderText",
                children: op
              }), gp && (0, wp.jsx)("div", {
                className: "ControllerSettingsHint",
                children: gp
              })]
            }), (0, wp.jsx)(fO.d, {
              options: Zp.map((pp => ({
                label: "label" in pp ? pp.label : Dp(pp.labelKey),
                value: pp.value
              }))),
              value: zp,
              onChange: pp => {
                Op(pp.value)
              }
            })]
          })
        })
      },
      oD = pp => {
        let {
          settingKey: op,
          label: gp,
          range: Zp,
          format: Tp
        } = pp;
        const zp = (0, bp.t)();
        return (0, wp.jsx)(tO.i, {
          name: gp,
          min: Zp.min,
          max: Zp.max,
          step: Zp.step,
          padStep: Zp.step,
          initValue: zp[op],
          format: Tp,
          onChange: pp => {
            (0, bp.q)({
              [op]: (0, KO.w)(pp, Zp)
            })
          }
        })
      };
    var gD = gp(11823),
      ZD = gp(11830);
    const TD = pp => pp instanceof DOMException && ("SecurityError" === pp.name || "NotAllowedError" === pp.name),
      zD = pp => {
        const [op] = [...pp.controllers].sort(((pp, op) => ZD.l[pp] - ZD.l[op]));
        return ZD.k[op]
      },
      OD = pp => {
        (0, gD.d)().allowPhoneMotion().catch((op => {
          pp && TD(op) ? pp() : console.warn("Could not enable the motion sensor", op)
        }))
      },
      DD = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      aD = pp => {
        let {
          status: op
        } = pp;
        const {
          t: gp
        } = (0, Tp.D)(), [Zp, zp] = (0, Wp.useState)(null), Op = `${op.controllers.join(",")}|${op.phoneMotion}`;
        (0, Wp.useEffect)((() => {
          zp(null)
        }), [Op]);
        const Dp = () => {
          (0, gD.d)().connectController().then((pp => {
            zp(pp > 0 ? "openFailed" : null)
          })).catch((pp => {
            TD(pp) ? zp("needsClick") : console.warn("Could not connect motion controller", pp)
          }))
        };
        if (op.hidSupported) {
          let pp = gp("controller:settingsGyroConnectHint");
          return "needsClick" === Zp ? pp = gp("controller:settingsGyroConnectNeedsClick") : "openFailed" === Zp ? pp = gp("controller:settingsGyroOpenFailed") : op.controllers.length > 0 && (pp = gp("controller:settingsGyroConnected", {
            name: zD(op)
          })), (0, wp.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, wp.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, wp.jsx)("div", {
                className: "ControllerSettingsHint",
                children: pp
              }), (0, wp.jsx)(XO.d, {
                onClick: Dp,
                children: gp("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === op.phoneMotion) return (0, wp.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, wp.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Zp && (0, wp.jsx)("div", {
              className: "ControllerSettingsHint",
              children: gp("controller:settingsGyroAllowNeedsTap")
            }), (0, wp.jsx)(XO.d, {
              onClick: () => {
                OD((() => {
                  zp("needsTap")
                }))
              },
              children: gp("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const ap = DD[op.phoneMotion];
        return ap ? (0, wp.jsx)("div", {
          className: "ControllerSettingsHint",
          children: gp(ap)
        }) : null
      },
      BD = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, bp.t)(), gp = (0, gD.f)(), Zp = (0, jp.z)(), zp = !gp.hidSupported && gp.phoneSupported && !gp.padConnected, Op = (gp.hidSupported || gp.phoneSupported) && !zp, Dp = (0, Ip.i)("pause");
        return (0, wp.jsxs)(wp.Fragment, {
          children: [(0, wp.jsx)(NO, {
            text: pp("controller:settingsGyro")
          }), zp && (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pp("controller:settingsGyroPhoneNeedsController")
          }), !Op && !zp && (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pp(gp.hidBlocked || gp.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Op && (0, wp.jsx)(tO.d, {
            label: pp(gp.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: op.gyroAiming,
            onClick: pp => {
              var op, gp;
              (0, bp.q)({
                gyroAiming: pp
              });
              const Zp = null === (op = null === (gp = navigator.userActivation) || void 0 === gp ? void 0 : gp.isActive) || void 0 === op || op;
              if (!pp || !Zp) return;
              const Tp = (0, gD.d)(),
                zp = Tp.getStatus();
              zp.hidSupported ? Tp.connectControllerIfNoneGranted().catch((pp => {
                console.warn("Motion controller picker unavailable", pp)
              })) : "needsPermission" === zp.phoneMotion && OD()
            },
            circleInfoText: pp(gp.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Op && gp.hidSupported && (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pp("controller:settingsGyroSteamHint")
          }), Op && op.gyroAiming && (0, wp.jsxs)(wp.Fragment, {
            children: [(0, wp.jsx)(aD, {
              status: gp
            }), (0, wp.jsx)(oD, {
              settingKey: "gyroSensitivity",
              label: pp("controller:settingsGyroSensitivity"),
              range: KO.Q,
              format: KO.K
            }), (0, wp.jsx)(pD, {
              label: pp("controller:settingsGyroActivation"),
              hint: "aiming" === op.gyroActivation && (0, wp.jsx)(eO.c, {
                text: pp("controller:settingsGyroAimingHint", {
                  button: eO.f
                }),
                glyph: (0, Ip.i)("use")
              }),
              options: KO.N,
              value: op.gyroActivation,
              onChange: pp => {
                (0, bp.q)({
                  gyroActivation: pp
                })
              }
            }), "button" === op.gyroActivation && (0, wp.jsx)(pD, {
              label: pp("controller:settingsGyroButton"),
              hint: pp("controller:settingsGyroButtonHint"),
              options: KO.r.filter((pp => pp !== Dp || pp === op.gyroButton)).map((pp => ({
                label: RT(Zp, pp),
                value: pp
              }))),
              value: op.gyroButton,
              onChange: pp => {
                (0, bp.q)({
                  gyroButton: pp
                })
              }
            })]
          })]
        })
      };
    var ID = gp(2167);
    const lD = () => {
      const {
        t: pp
      } = (0, Tp.D)(), op = (0, bp.t)(), gp = (0, jp.z)();
      return (0, wp.jsxs)(wp.Fragment, {
        children: [(0, wp.jsx)(NO, {
          text: pp("controller:settingsAccessibility")
        }), (0, wp.jsx)(tO.d, {
          label: pp("controller:settingsSwapConfirmBack"),
          checked: (0, Ip.H)(op.swapConfirmBack, gp),
          onClick: pp => {
            (0, bp.q)({
              swapConfirmBack: pp === (0, Ip.H)(null, gp) ? null : pp
            }), ID.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: pp("controller:settingsSwapConfirmBackInfo")
        }), (0, wp.jsx)(pD, {
          label: pp("controller:settingsButtonRepeat"),
          hint: pp("controller:settingsButtonRepeatHint"),
          options: KO.p,
          value: op.buttonRepeat,
          onChange: pp => {
            (0, bp.q)({
              buttonRepeat: pp
            })
          }
        }), (0, wp.jsx)(pD, {
          label: pp("controller:settingsTapHoldTime"),
          hint: pp("controller:settingsTapHoldTimeHint"),
          options: KO.ob,
          value: op.tapHoldTime,
          onChange: pp => {
            (0, bp.q)({
              tapHoldTime: pp
            })
          }
        }), (0, wp.jsx)(pD, {
          label: pp("controller:settingsEmoteButton"),
          hint: pp("wheel" === op.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: KO.F,
          value: op.emoteButton,
          onChange: pp => {
            (0, bp.q)({
              emoteButton: pp
            })
          }
        }), (0, wp.jsx)(pD, {
          label: pp("controller:settingsAttackMode"),
          hint: pp("toggle" === op.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: KO.o,
          value: op.attackMode,
          onChange: pp => {
            (0, bp.q)({
              attackMode: pp
            })
          }
        }), (0, wp.jsx)(tO.d, {
          label: pp("controller:settingsLargePointer"),
          checked: op.largePointer,
          onClick: pp => {
            (0, bp.q)({
              largePointer: pp
            })
          },
          circleInfoText: pp("controller:settingsLargePointerInfo")
        })]
      })
    };
    var bD = gp(11833);
    const jD = new class {
        constructor(pp) {
          this.router = pp, this.current = null
        }
        claim(pp, op) {
          const gp = this.current;
          gp && (this.current = null, gp.release(), gp.onTakenOver());
          const Zp = this.router.register({
              ...pp,
              name: "capture"
            }),
            Tp = {
              release: Zp,
              onTakenOver: op
            };
          return this.current = Tp, () => {
            this.current === Tp && (this.current = null), Zp()
          }
        }
      }(lp.b),
      qD = pp => {
        (0, Wp.useEffect)((() => {
          if (!pp) return;
          const op = pp();
          let gp = !1;
          const Zp = () => {
              gp || (gp = !0, op.onEnd())
            },
            Tp = jD.claim({
              isActive: () => !gp,
              onFrame: pp => {
                op.onFrame(pp, Zp)
              }
            }, Zp),
            zp = void 0 === op.timeoutMs ? void 0 : window.setTimeout(Zp, op.timeoutMs),
            Op = pp => {
              "Escape" === pp.key && (pp.preventDefault(), pp.stopPropagation(), Zp())
            };
          return window.addEventListener("keydown", Op, !0), () => {
            gp = !0, Tp(), window.clearTimeout(zp), window.removeEventListener("keydown", Op, !0)
          }
        }), [pp])
      },
      CD = pp => {
        let {
          row: op,
          capturing: gp,
          onCapture: Zp,
          holdFillRef: zp,
          onRebind: Op,
          swapped: Dp
        } = pp;
        const {
          t: ap
        } = (0, Tp.D)();
        if ("fixed" === op.kind) return (0, wp.jsx)(sz.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, wp.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, wp.jsx)("div", {
              className: "ControlName",
              children: ap(op.labelKey)
            }), (0, wp.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, wp.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, wp.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, wp.jsx)(FT, {
                    glyph: "move" === op.stick ? (0, Ip.v)() : (0, Ip.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Bp
        } = op, lp = (0, Ip.i)(Bp), bp = (0, Ip.m)(Bp), jp = lp !== bp && (0, Ip.d)(Bp, bp);
        return (0, wp.jsxs)(sz.b, {
          level: 2,
          surface: "panel",
          className: Gp()("ControlRow PadControlRow", {
            Capturing: gp
          }),
          children: [(0, wp.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, wp.jsx)("div", {
              className: "ControlName",
              children: ap(KO.h[Bp])
            }), (0, wp.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!gp && (0, wp.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, wp.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Zp(Bp)
                  },
                  children: (0, wp.jsx)(FT, {
                    glyph: lp
                  })
                }), jp && (0, wp.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: ap("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Op(Bp, bp)
                  },
                  children: (0, wp.jsx)(MO.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), gp && (0, wp.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, wp.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, wp.jsx)("span", {
                    children: ap("controller:settingsCapturePrompt")
                  }), (0, wp.jsx)("div", {
                    ref: zp,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, wp.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Zp(null)
                  },
                  children: "\xd7"
                })]
              }), gp && (0, wp.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, wp.jsx)(eO.c, {
                  text: ap((0, Ip.d)(Bp, (0, Ip.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: eO.f
                  }),
                  glyph: (0, Ip.i)("menuBack")
                })
              })]
            })]
          }), Dp.map((pp => (0, wp.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, wp.jsx)(eO.c, {
              text: ap("controller:settingsSwapNotice", {
                action: ap(KO.h[pp]),
                button: eO.f
              }),
              glyph: (0, Ip.i)(pp)
            })
          }, pp))), gp && (0, wp.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${KO.t}ms`
            }
          })]
        })
      },
      iD = [],
      UD = pp => {
        let {
          layoutSetting: op
        } = pp;
        const {
          t: gp
        } = (0, Tp.D)(), Zp = (0, bp.t)();
        (0, jp.z)();
        const zp = (0, Wp.useRef)(null),
          [Op, Dp] = (0, Wp.useState)(null),
          ap = (0, Wp.useCallback)(((pp, op) => {
            const gp = (0, bp.j)().bindings;
            (0, Ip.D)(pp, op);
            const Zp = (0, Ip.x)(gp, pp);
            Dp(Zp.length > 0 ? {
              action: pp,
              swapped: Zp
            } : null)
          }), []),
          [Bp, Cp] = ((pp, op) => {
            const [gp, Zp] = (0, Wp.useState)(null), Tp = (0, Wp.useMemo)((() => gp ? () => {
              const Tp = (0, Ip.i)("menuBack"),
                zp = new KO.b(Tp, (0, Ip.i)("menuConfirm"), (pp => (0, Ip.d)(gp, pp)));
              return {
                onFrame: (Zp, Op) => {
                  var Dp;
                  const ap = Zp.frame.timestampMs,
                    Bp = zp.update({
                      ...Zp,
                      isDown: pp => (0, qp.G)(Zp.frame.values, pp)
                    }, ap);
                  null === (Dp = pp.current) || void 0 === Dp || Dp.style.setProperty("width", 100 * zp.getBindHoldProgress(ap) + "%"), Bp && ("bind" === Bp.kind ? (lp.b.consumeButton(Bp.button), op(gp, Bp.button)) : lp.b.consumeButton(Tp), Op())
                },
                onEnd: () => {
                  Zp(null)
                },
                timeoutMs: KO.t
              }
            } : null), [gp, pp, op]);
            return qD(Tp), [gp, Zp]
          })(zp, ap),
          ip = pp => {
            pp && Dp(null), Cp(pp)
          };
        (0, Wp.useEffect)((() => {
          if (!Op) return;
          const pp = window.setTimeout((() => {
            Dp(null)
          }), KO.kb);
          return () => {
            window.clearTimeout(pp)
          }
        }), [Op]);
        const Up = !Zp.swapSticks && 0 === Object.keys(Zp.bindings).length;
        return (0, wp.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, wp.jsx)("div", {
            className: "SliderText",
            children: gp("controller:settingsRemap")
          }), (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: gp("controller:settingsRemapHint")
          }), (0, wp.jsx)(XO.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Up,
            onClick: () => {
              ip(null), Dp(null), (0, Ip.E)()
            },
            children: gp("controller:settingsResetAll")
          }), op, KO.fb.map(((pp, op) => (0, wp.jsx)(bD.c, {
            title: gp(pp.titleKey),
            defaultOpen: 0 === op,
            children: pp.rows.map((pp => (0, wp.jsx)(CD, {
              row: pp,
              capturing: "action" === pp.kind && pp.action === Bp,
              onCapture: ip,
              holdFillRef: zp,
              onRebind: ap,
              swapped: "action" === pp.kind && (null === Op || void 0 === Op ? void 0 : Op.action) === pp.action ? Op.swapped : iD
            }, "action" === pp.kind ? pp.action : pp.labelKey)))
          }, pp.titleKey)))]
        })
      },
      rD = pp => {
        let {
          deadzone: op,
          dotRef: gp,
          labelKey: Zp
        } = pp;
        const {
          t: zp
        } = (0, Tp.D)();
        return (0, wp.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, wp.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, wp.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * op + "%",
                height: 100 * op + "%"
              }
            }), (0, wp.jsx)("div", {
              ref: gp,
              className: "ControllerTesterDot"
            })]
          }), (0, wp.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: zp(Zp)
          })]
        })
      },
      dD = (pp, op, gp, Zp) => {
        var Tp;
        pp && (pp.style.left = 50 + 50 * Math.max(-1, Math.min(1, op.x)) + "%", pp.style.top = 50 + 50 * Math.max(-1, Math.min(1, op.y)) + "%", null === (Tp = pp.parentElement) || void 0 === Tp || Tp.classList.toggle("Active", Zp || Math.hypot(op.x, op.y) > gp))
      },
      VD = pp => {
        const op = {
            deadzone: pp.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          gp = {
            deadzone: pp.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return pp.swapSticks ? {
          left: gp,
          right: op
        } : {
          left: op,
          right: gp
        }
      },
      vD = () => {
        const {
          t: pp
        } = (0, Tp.D)(), op = (() => {
          const [pp, op] = (0, Wp.useState)((() => Op.c.getActivePad()));
          return (0, rT.f)(Op.b, (() => {
            op(Op.c.getActivePad())
          })), pp
        })(), gp = VD((0, bp.t)()), Zp = (0, Wp.useRef)(null), zp = (0, Wp.useRef)(null), Dp = (0, Wp.useRef)([]), ap = (0, Wp.useRef)(null), Bp = (0, Wp.useRef)(null), [jp, Cp] = (pp => {
          const [op, gp] = (0, Wp.useState)(!1), Zp = (0, Wp.useMemo)((() => op ? () => {
            const op = (0, Ip.i)("menuBack"),
              Zp = new KO.e;
            return {
              onFrame: (gp, Tp) => {
                var zp;
                const Op = Zp.update({
                  pressed: gp.wasPressed(op),
                  held: gp.isHeld(op)
                }, gp.frame.timestampMs);
                null === (zp = pp.current) || void 0 === zp || zp.style.setProperty("width", 100 * Op + "%"), Op >= 1 && (lp.b.consumeButton(op), Tp())
              },
              onEnd: () => {
                gp(!1)
              }
            }
          } : null), [op, pp]);
          return qD(Zp), [op, gp]
        })(zp);
        (0, Wp.useEffect)((() => {
          const pp = pp => {
            for (const gp of qp.V) {
              const op = (0, qp.m)(gp),
                Zp = Dp.current[op];
              if (!Zp) continue;
              const Tp = pp.values[op];
              Zp.classList.toggle("Pressed", Tp >= qp.y), (0, qp.J)(op) && Zp.style.setProperty("--trigger-fill", `${Math.round(100*Tp)}%`)
            }
            const op = VD((0, bp.j)());
            dD(ap.current, pp.leftStick, op.left.deadzone, pp.values[(0, qp.m)("LS")] >= qp.y), dD(Bp.current, pp.rightStick, op.right.deadzone, pp.values[(0, qp.m)("RS")] >= qp.y)
          };
          return op || pp((0, qp.v)()), Op.c.onFrame(pp)
        }), [op]), (0, Wp.useEffect)((() => {
          op || Cp(!1)
        }), [op, Cp]), (0, Wp.useEffect)((() => {
          var pp;
          jp && (null === (pp = Zp.current) || void 0 === pp || pp.scrollIntoView({
            block: "nearest"
          }))
        }), [jp]);
        const ip = KO.ab.find((pp => pp.value === (null === op || void 0 === op ? void 0 : op.family)));
        return (0, wp.jsxs)("div", {
          ref: Zp,
          className: Gp()("SettingBox ControllerTester", {
            Testing: jp
          }),
          children: [(0, wp.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, wp.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [op && (0, wp.jsx)("div", {
                children: pp("controller:settingsTesterFamily", {
                  family: ip ? pp(ip.labelKey) : op.family
                })
              }), op && (0, wp.jsx)("div", {
                className: "ControllerTesterPadId",
                children: op.id
              }), !op && (0, wp.jsx)("div", {
                children: pp("controller:settingsTesterNoPad")
              })]
            }), (op || jp) && (0, wp.jsx)(XO.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Cp(!jp)
              },
              children: pp(jp ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), op && !jp && (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pp("controller:settingsTesterHint")
          }), jp && (0, wp.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, wp.jsx)(eO.c, {
              text: pp("controller:settingsTesterTesting", {
                button: eO.f
              }),
              glyph: (0, Ip.i)("menuBack")
            }), (0, wp.jsx)("div", {
              ref: zp,
              className: "ControllerTesterExitFill"
            })]
          }), (0, wp.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, wp.jsx)(rD, {
              deadzone: gp.left.deadzone,
              dotRef: ap,
              labelKey: gp.left.labelKey
            }), (0, wp.jsx)("div", {
              className: "ControllerTesterButtons",
              children: qp.V.map((pp => {
                const gp = (0, qp.m)(pp);
                return (0, wp.jsx)(sz.b, {
                  level: 2,
                  ref: pp => {
                    Dp.current[gp] = pp
                  },
                  className: (0, qp.J)(gp) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, wp.jsx)(FT, {
                    glyph: pp,
                    family: null === op || void 0 === op ? void 0 : op.family
                  })
                }, pp)
              }))
            }), (0, wp.jsx)(rD, {
              deadzone: gp.right.deadzone,
              dotRef: Bp,
              labelKey: gp.right.labelKey
            })]
          })]
        })
      },
      SD = (0, Wp.memo)((function() {
        const {
          t: pp
        } = (0, Tp.D)(), op = (0, bp.t)(), [gp, Zp] = (0, Wp.useState)(!1);
        return (0, Wp.useEffect)((() => {
          if (!gp) return;
          const pp = window.setTimeout((() => {
            Zp(!1)
          }), KO.kb);
          return () => {
            window.clearTimeout(pp)
          }
        }), [gp]), (0, wp.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, wp.jsx)(NO, {
            text: pp("controller:settingsLook")
          }), (0, wp.jsx)(oD, {
            settingKey: "lookSensitivityX",
            label: pp("controller:settingsLookSensitivityX"),
            range: KO.hb,
            format: KO.L
          }), (0, wp.jsx)(oD, {
            settingKey: "lookSensitivityY",
            label: pp("controller:settingsLookSensitivityY"),
            range: KO.hb,
            format: KO.L
          }), (0, wp.jsx)(oD, {
            settingKey: "aimLookSensitivity",
            label: pp("controller:settingsAimLookSensitivity"),
            range: KO.k,
            format: KO.L
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsLookCurve"),
            hint: pp("controller:settingsLookCurveHint"),
            options: KO.Y,
            value: op.lookCurve,
            onChange: pp => {
              (0, bp.q)({
                lookCurve: pp
              })
            }
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsInvertLookX"),
            checked: op.invertLookX,
            onClick: pp => {
              (0, bp.q)({
                invertLookX: pp
              })
            }
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsInvertLookY"),
            checked: op.invertLookY,
            onClick: pp => {
              (0, bp.q)({
                invertLookY: pp
              })
            }
          }), (0, wp.jsx)(oD, {
            settingKey: "lookDeadzone",
            label: pp("controller:settingsLookDeadzone"),
            range: KO.C,
            format: KO.J
          }), (0, wp.jsx)(BD, {}), (0, wp.jsx)(NO, {
            text: pp("controller:settingsMovement")
          }), (0, wp.jsx)(oD, {
            settingKey: "moveDeadzone",
            label: pp("controller:settingsMoveDeadzone"),
            range: KO.C,
            format: KO.J
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsAutoSprint"),
            checked: op.autoSprint,
            onClick: pp => {
              (0, bp.q)({
                autoSprint: pp
              })
            },
            circleInfoText: pp("controller:settingsAutoSprintInfo")
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsSneak"),
            options: KO.ib,
            value: op.sneakMode,
            onChange: pp => {
              (0, bp.q)({
                sneakMode: pp
              })
            }
          }), (0, wp.jsx)(NO, {
            text: pp("controller:settingsButtons")
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsPromptFamily"),
            options: KO.ab,
            value: op.promptFamily,
            onChange: pp => {
              (0, bp.q)({
                promptFamily: pp
              })
            }
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsHideButtonHints"),
            checked: op.hideButtonHints,
            onClick: pp => {
              (0, bp.q)({
                hideButtonHints: pp
              })
            }
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsVibration"),
            checked: op.vibration,
            onClick: pp => {
              (0, bp.q)({
                vibration: pp
              }), pp && aT("preview")
            }
          }), (0, wp.jsx)(oD, {
            settingKey: "cursorSpeed",
            label: pp("controller:settingsCursorSpeed"),
            range: KO.y,
            format: KO.L
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsCursorMagnetism"),
            checked: op.cursorMagnetism,
            onClick: pp => {
              (0, bp.q)({
                cursorMagnetism: pp
              })
            }
          }), (0, wp.jsx)(tO.d, {
            label: pp("controller:settingsMenuBackToCategories"),
            checked: op.menuBackToCategories,
            onClick: pp => {
              (0, bp.q)({
                menuBackToCategories: pp
              })
            }
          }), (0, wp.jsx)(UD, {
            layoutSetting: (0, wp.jsxs)(wp.Fragment, {
              children: [Ip.e.map((gp => (0, wp.jsx)(tO.d, {
                label: pp(KO.V[gp]),
                checked: (0, Ip.B)(gp, op),
                onClick: pp => {
                  Zp(!(0, Ip.J)(gp, pp))
                }
              }, gp))), gp && (0, wp.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: pp("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, wp.jsx)(lD, {}), (0, wp.jsx)(NO, {
            text: pp("controller:settingsAlternatives")
          }), (0, wp.jsx)("div", {
            className: "ControllerSettingsHint",
            children: pp("controller:settingsAlternativesHint")
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsMenuNavigation"),
            hint: pp("controller:settingsMenuNavigationHint"),
            options: KO.Z,
            value: op.menuNavigation,
            onChange: pp => {
              (0, bp.q)({
                menuNavigation: pp
              })
            }
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsInventoryNavigation"),
            hint: pp("controller:settingsInventoryNavigationHint"),
            options: KO.T,
            value: op.inventoryNavigation,
            onChange: pp => {
              (0, bp.q)({
                inventoryNavigation: pp
              })
            }
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsQuickChat"),
            hint: pp("controller:settingsQuickChatHint"),
            options: KO.eb,
            value: op.quickChat,
            onChange: pp => {
              (0, bp.q)({
                quickChat: pp
              })
            }
          }), (0, wp.jsx)(pD, {
            label: pp("controller:settingsLeaderboardButton"),
            hint: pp("controller:settingsLeaderboardButtonHint"),
            options: KO.W,
            value: op.leaderboardButton,
            onChange: pp => {
              (0, bp.q)({
                leaderboardButton: pp
              })
            }
          }), (0, wp.jsx)(NO, {
            text: pp("controller:settingsTester")
          }), (0, wp.jsx)(vD, {})]
        })
      }));
    (0, Tp.c)(Zp);
    for (const sD of (0, zp.n)()) sD.connected ? Op.c.handleConnectionEvent(sD) : Op.c.handleDisconnectionEvent(sD);
    const RD = () => null !== Op.c.getActivePad(),
      FD = () => Dg.getState(),
      AD = () => Dg.isSteppingSlots(),
      yD = (pp, op) => {
        const gp = oT.getFocused();
        oT.isActive() && gp && pp.contains(gp) && oT.setFocus(op, {
          scroll: !1
        })
      }
  },
  11082: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => Bp
    });
    var Zp = gp(1930),
      Tp = gp(1928);
    const zp = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Op = "28de",
      Dp = new Set(["1205"]),
      ap = (pp, op) => {
        const gp = (0, Zp.c)(pp);
        if ((null === gp || void 0 === gp ? void 0 : gp.vendor) === Op) return Dp.has(gp.product) ? "steamdeck" : "xbox";
        if (gp && zp[gp.vendor]) return zp[gp.vendor];
        if ((0, Tp.d)(pp)) return "nintendo";
        const ap = `${pp} ${null!==op&&void 0!==op?op:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(ap) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(ap) ? "nintendo" : /steam deck/.test(ap) ? "steamdeck" : "xbox"
      },
      Bp = pp => {
        var op;
        return (null === (op = (0, Zp.c)(pp)) || void 0 === op ? void 0 : op.vendor) === Op
      }
  },
  11131: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      d: () => Dp
    });
    var Zp = gp(11076);
    const Tp = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      zp = new Set(["capture", "gameplay"]),
      Op = ["Up", "Down", "Left", "Right"],
      Dp = pp => Op.includes(pp),
      ap = .25;
    const Bp = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Zp.U).fill(!1), this.previousHeld = new Array(Zp.U).fill(!1), this.consumedButtons = new Array(Zp.U).fill(!1), this.suppressedReleases = new Array(Zp.U).fill(!1), this.wakeOwned = new Array(Zp.U).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Zp.v)()
      }
      register(pp) {
        return this.consumers.has(pp.name) && console.warn(`Controller consumer "${pp.name}" registered twice; the newer one replaces it.`), this.consumers.set(pp.name, pp), () => {
          var op;
          this.consumers.get(pp.name) === pp && (this.activeName === pp.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (op = this.peek) || void 0 === op ? void 0 : op.over) === pp.name && (this.peek = null), this.consumers.delete(pp.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(pp) {
        return this.held[(0, Zp.m)(pp)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Zp.U).fill(!1), this.previousHeld = new Array(Zp.U).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Zp.v)()
      }
      dispatch(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = pp, this.previousHeld = this.held, this.held = (0, Zp.s)(pp.values, this.previousHeld);
        for (let zp = 0; zp < Zp.U; zp++) this.suppressedReleases[zp] = !this.held[zp] && this.consumedButtons[zp], this.held[zp] || (this.consumedButtons[zp] = !1), this.wakeOwned[zp] && (this.held[zp] ? (this.consumedButtons[zp] = !0, this.wakeOwned[zp] = !1) : pp.values[zp] < Zp.T && (this.wakeOwned[zp] = !1));
        Math.hypot(pp.leftStick.x, pp.leftStick.y) < ap && (this.leftStickConsumed = !1), Math.hypot(pp.rightStick.x, pp.rightStick.y) < ap && (this.rightStickConsumed = !1);
        const Tp = this.pickActive();
        if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) !== this.activeName) {
          var Op, Dp, Bp, Ip, lp, bp;
          const pp = this.activeName,
            op = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            gp = null !== (Op = null === Tp || void 0 === Tp || null === (Dp = Tp.peek) || void 0 === Dp ? void 0 : Dp.call(Tp)) && void 0 !== Op ? Op : null,
            zp = null === pp && !!gp && !(null === (Bp = this.consumers.get(gp.over)) || void 0 === Bp || !Bp.onPeekFrame),
            ap = gp && (gp.over === pp || zp) ? gp : null,
            jp = null !== this.peek && this.peek.over === (null === Tp || void 0 === Tp ? void 0 : Tp.name) ? this.peek : null;
          this.deactivateCurrent(null !== ap, null !== jp), this.activeName = null !== (Ip = null === Tp || void 0 === Tp ? void 0 : Tp.name) && void 0 !== Ip ? Ip : null, null === pp || this.handOffPending || this.consumeAllHeld();
          const qp = null === (lp = null !== ap && void 0 !== ap ? ap : jp) || void 0 === lp ? void 0 : lp.stick;
          "left" === qp && op.left ? this.leftStickConsumed = !1 : "right" === qp && op.right && (this.rightStickConsumed = !1), this.peek = ap, Tp || null === pp ? Tp && (null === (bp = this.idleResume) || void 0 === bp ? void 0 : bp.name) === Tp.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: pp,
            left: op.left && this.leftStickConsumed,
            right: op.right && this.rightStickConsumed
          }, Tp && (this.idleResume = null);
          for (let Tp = 0; Tp < Zp.U; Tp++) this.previousHeld[Tp] && !this.held[Tp] && (this.suppressedReleases[Tp] = !0)
        }
        var jp, qp;
        (this.handOffPending = !1, Tp) && (gp && !zp.has(Tp.name) && this.consumeWakePress(Tp), Tp.onFrame(this.buildInput(pp, op, gp)), this.peek && (null === (jp = this.consumers.get(this.peek.over)) || void 0 === jp || null === (qp = jp.onPeekFrame) || void 0 === qp || qp.call(jp, this.buildInput(pp, op, !1, this.peek.stick))))
      }
      consumeWakePress(pp) {
        for (let Tp = 0; Tp < Zp.U; Tp++) {
          var op, gp;
          const zp = Zp.V[Tp];
          (null !== (op = null === (gp = pp.wakePressActs) || void 0 === gp ? void 0 : gp.call(pp, zp)) && void 0 !== op ? op : Op.includes(zp)) || (this.held[Tp] ? this.consumedButtons[Tp] = !0 : this.lastFrame.values[Tp] >= Zp.P && (this.wakeOwned[Tp] = !0))
        }
      }
      pickActive() {
        for (const pp of Tp) {
          const op = this.consumers.get(pp);
          if (op && op.isActive()) return op
        }
        return null
      }
      deactivateCurrent() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var gp, Zp, Tp, zp;
        this.activeName && (null === (gp = this.consumers.get(this.activeName)) || void 0 === gp || null === (Zp = gp.onDeactivate) || void 0 === Zp || Zp.call(gp, pp));
        this.peek && !op && (null === (Tp = this.consumers.get(this.peek.over)) || void 0 === Tp || null === (zp = Tp.onDeactivate) || void 0 === zp || zp.call(Tp, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Tp = 0; Tp < Zp.U; Tp++) this.held[Tp] && (this.consumedButtons[Tp] = !0);
        const {
          leftStick: op,
          rightStick: gp
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== pp && (this.leftStickConsumed || Math.hypot(op.x, op.y) >= ap), this.rightStickConsumed = "right" !== pp && (this.rightStickConsumed || Math.hypot(gp.x, gp.y) >= ap)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(pp) {
        const op = (0, Zp.m)(pp);
        this.held[op] && (this.consumedButtons[op] = !0)
      }
      buildInput(pp, op, gp, Tp) {
        const zp = this.held,
          Op = this.previousHeld,
          Dp = Tp ? new Array(Zp.U).fill(!0) : [...this.consumedButtons],
          ap = Tp ? Dp : [...this.suppressedReleases],
          Bp = !this.leftStickConsumed && (!Tp || "left" === Tp),
          Ip = !this.rightStickConsumed && (!Tp || "right" === Tp);
        return {
          frame: pp,
          dtMs: op,
          isHeld: pp => {
            const op = (0, Zp.m)(pp);
            return zp[op] && !Dp[op]
          },
          wasPressed: pp => {
            const op = (0, Zp.m)(pp);
            return zp[op] && !Op[op] && !Dp[op]
          },
          wasReleased: pp => {
            const op = (0, Zp.m)(pp);
            return !zp[op] && Op[op] && !ap[op]
          },
          value: op => {
            const gp = (0, Zp.m)(op);
            return Dp[gp] ? 0 : pp.values[gp]
          },
          leftStick: Bp ? pp.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Ip ? pp.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: gp
        }
      }
    }
  },
  11111: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp.f,
      g: () => bp.i,
      j: () => sp,
      n: () => Jp,
      q: () => Lp,
      t: () => kp
    });
    var Zp = gp(64),
      Tp = gp(1135),
      zp = gp(20),
      Op = gp(1946),
      Dp = gp(33),
      ap = gp(11114),
      Bp = gp(11076),
      Ip = gp(11103),
      lp = gp(11067),
      bp = gp(2602),
      jp = gp(11119);
    const qp = {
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
      Cp = "controllerSettings",
      ip = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Up = ["auto", ...ap.c],
      rp = pp => op => "number" === typeof op && Number.isFinite(op) ? (0, jp.w)(op, pp) : void 0,
      dp = pp => "boolean" === typeof pp ? pp : void 0,
      Vp = pp => op => (0, Tp.e)(pp, op) ? op : void 0,
      vp = {
        lookSensitivityX: rp(jp.hb),
        lookSensitivityY: rp(jp.hb),
        aimLookSensitivity: rp(jp.k),
        invertLookX: dp,
        invertLookY: dp,
        lookCurve: Vp(Bp.L),
        lookDeadzone: rp(jp.C),
        moveDeadzone: rp(jp.C),
        swapSticks: dp,
        autoSprint: dp,
        sneakMode: Vp(["toggle", "hold"]),
        tapHoldTime: Vp(["short", "medium", "long"]),
        attackMode: Vp(["hold", "toggle"]),
        promptFamily: Vp(Up),
        hideButtonHints: dp,
        vibration: dp,
        cursorSpeed: rp(jp.y),
        cursorMagnetism: dp,
        buttonRepeat: Vp(Bp.p),
        largePointer: dp,
        menuBackToCategories: dp,
        swapConfirmBack: dp,
        menuNavigation: Vp(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Vp(["hybrid", "slot", "cursor"]),
        quickChat: Vp(["wheel", "off"]),
        leaderboardButton: Vp(["shop", "leaderboard"]),
        gyroAiming: dp,
        gyroSensitivity: rp(jp.Q),
        gyroActivation: Vp(["always", "aiming", "button"]),
        gyroButton: Vp(Bp.V),
        emoteButton: Vp(["tapHold", "wheel"])
      },
      Sp = [{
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
      Rp = pp => {
        const op = {};
        if ("object" !== typeof pp || null === pp) return op;
        for (const [gp, Zp] of Object.entries(pp)) Object.prototype.hasOwnProperty.call(Ip.g, gp) && (0, Tp.e)(Bp.V, Zp) && (op[gp] = Zp);
        return op
      },
      Fp = pp => {
        const op = {};
        for (const gp of Object.keys(qp))("bindings" === gp ? Object.keys(pp.bindings).length > 0 : pp[gp] !== qp[gp]) && (op[gp] = pp[gp]);
        0 !== Object.keys(op).length ? Dp.j.setItem(Cp, op) : Dp.j.removeItem(Cp)
      };
    let Ap = (() => {
        const pp = Dp.j.getItem(Cp),
          op = (pp => {
            const op = "object" === typeof pp && null !== pp ? pp : {},
              gp = {
                ...qp,
                bindings: Rp(op.bindings)
              };
            for (const Tp of Object.keys(vp)) {
              const pp = vp[Tp](op[Tp]);
              void 0 !== pp && (gp[Tp] = pp)
            }
            const Zp = Object.keys(op).filter((pp => !!Object.prototype.hasOwnProperty.call(qp, pp) && ("bindings" === pp ? "object" !== typeof op.bindings || null === op.bindings || Object.keys(op.bindings).length !== Object.keys(gp.bindings).length : gp[pp] !== op[pp])));
            return Zp.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Zp.join(", ")}`), gp
          })(pp);
        return null !== pp && void 0 !== pp && Fp(op), op
      })(),
      yp = {
        ...Ap,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const pp = {},
            op = new URLSearchParams(window.location.search);
          for (const {
              param: gp,
              key: Zp
            }
            of Sp) {
            const Tp = vp[Zp](op.get(gp));
            void 0 !== Tp && (pp[Zp] = Tp)
          }
          return pp
        })()
      };
    const sp = () => yp,
      Jp = () => {
        var pp, op;
        const gp = sp().promptFamily;
        return "auto" !== gp ? gp : null !== (pp = null === (op = lp.c.getActivePad()) || void 0 === op ? void 0 : op.family) && void 0 !== pp ? pp : "xbox"
      },
      Lp = pp => {
        const op = yp;
        Ap = {
          ...Ap,
          ...pp
        }, Fp(Ap), yp = {
          ...yp,
          ...pp
        }, (pp => {
          zp.e.Zl(bp.i, yp), ip.some((op => pp[op] !== yp[op])) && zp.e.Zl(bp.f, yp)
        })(op)
      },
      kp = () => {
        const [pp, op] = (0, Zp.useState)(yp);
        return (0, Op.f)(bp.i, op), pp
      }
  },
  11577: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    const Zp = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Tp = pp => Zp.has(pp)
  },
  11067: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp.b,
      c: () => ip
    });
    var Zp = gp(11076),
      Tp = gp(11082);
    const zp = .1,
      Op = .3;
    class Dp {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(pp, op) {
        const gp = null === this.lastMs ? 0 : Math.min(Math.max(0, op - this.lastMs), 100);
        this.lastMs = op;
        const Zp = Math.hypot(pp.x, pp.y);
        if (Zp >= Op) return this.anchor = null, void(this.returning = !0);
        Zp >= zp || (this.returning = !1);
        const Tp = this.anchor;
        if (!Tp || Math.hypot(pp.x - Tp.x, pp.y - Tp.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: pp.x,
          y: pp.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += gp, this.steadyMs < 1e3) return;
        const Dp = Math.max(Zp, Math.hypot(Tp.x, Tp.y));
        Dp < zp ? this.deadzone = 0 : this.returning && (this.deadzone = Dp + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(pp) {
        return Math.hypot(pp.x, pp.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : pp
      }
    }
    var ap = gp(11087),
      Bp = gp(1920),
      Ip = gp(1928),
      lp = gp(11094),
      bp = gp(2602);
    const jp = Op,
      qp = pp => {
        const op = new Array(Zp.U).fill(0);
        for (let gp = 0; gp < Zp.U && gp < pp.buttons.length; gp++) {
          const Tp = pp.buttons[gp];
          op[gp] = Tp.pressed && !(0, Zp.J)(gp) ? Math.max(Tp.value, Zp.y) : Tp.value
        }
        return op
      },
      Cp = (pp, op) => {
        var gp, Zp;
        return {
          x: null !== (gp = pp.axes[op]) && void 0 !== gp ? gp : 0,
          y: null !== (Zp = pp.axes[op + 1]) && void 0 !== Zp ? Zp : 0
        }
      };
    const ip = new class {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ap.c;
        this.readGamepads = pp, this.requireTrustedPads = op, this.nativeReader = gp, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = pp => {
          pp.isTrusted && this.trustedIndices.add(pp.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = pp => {
          this.trustedIndices.delete(pp.gamepad.index)
        }, this.Ll = pp => {
          if (this.rafId = 0, !this.running) return;
          const op = 0 === this.lastTimestampMs ? 16 : Math.min(100, pp - this.lastTimestampMs);
          this.lastTimestampMs = pp;
          try {
            this.poll(pp, op)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Ll))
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
      onFrame(pp) {
        return this.frameListeners.add(pp), () => {
          this.frameListeners.delete(pp)
        }
      }
      onActivePadChanged(pp) {
        return this.connectionListeners.add(pp), () => {
          this.connectionListeners.delete(pp)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(pp) {
        return this.connectedListeners.add(pp), () => {
          this.connectedListeners.delete(pp)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const pp = this.readPads()[this.activeInfo.index],
          op = pp ? this.readPad(pp) : null;
        return op && op.id === this.activeInfo.id ? pp : null
      }
      poll(pp, op) {
        var gp, Tp;
        const zp = this.readPads();
        let Op = null,
          ap = !1;
        const Bp = [],
          Ip = Math.max(zp.length, this.slots.length);
        for (let dp = 0; dp < Ip; dp++) {
          var lp;
          const op = dp < zp.length ? zp[dp] : null,
            gp = op ? this.readPad(op) : null;
          if (!gp || !gp.connected || !this.isUsable(gp)) {
            this.slots[dp] = null;
            continue
          }
          let Tp = this.slots[dp];
          Tp && Tp.id === gp.id || (Tp = {
            id: gp.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Dp,
            rightRest: new Dp
          }, this.slots[dp] = Tp);
          const Ip = Cp(gp, 0),
            bp = Cp(gp, 2);
          !Tp.leftSettled && Math.hypot(Ip.x, Ip.y) < jp && (Tp.leftSettled = !0), !Tp.rightSettled && Math.hypot(bp.x, bp.y) < jp && (Tp.rightSettled = !0), Tp.leftRest.observe(Ip, pp), Tp.rightRest.observe(bp, pp);
          const ip = qp(gp),
            Up = (0, Zp.s)(ip, Tp.held),
            rp = Tp.held,
            Vp = Up.map(((pp, op) => pp && !rp[op]));
          Tp.held = Up;
          const vp = {
            pad: gp,
            slot: Tp,
            values: ip
          };
          dp === (null === (lp = this.activeInfo) || void 0 === lp ? void 0 : lp.index) && gp.id === this.activeInfo.id ? (Op = vp, ap = Vp.includes(!0)) : Vp.includes(!0) && Bp.push({
            polled: vp,
            rose: Vp
          })
        }
        const bp = this.slots.some((pp => null !== pp));
        if (bp !== this.anyPadConnected) {
          this.anyPadConnected = bp;
          for (const pp of this.connectedListeners) pp()
        }
        const ip = null !== (gp = null === (Tp = Op) || void 0 === Tp ? void 0 : Tp.slot.held) && void 0 !== gp ? gp : [],
          Up = ap ? void 0 : Bp.find((pp => {
            let {
              rose: op
            } = pp;
            return op.some(((pp, op) => pp && !ip[op]))
          }));
        if (Up ? (Op = Up.polled, this.setActive(Up.polled.pad)) : this.activeInfo && !Op && this.setActive(null), !Op || !this.activeInfo) return;
        const rp = ((pp, op) => {
          let {
            pad: gp,
            slot: Tp,
            values: zp
          } = pp;
          const Op = (0, Zp.v)(op);
          return Op.values = zp, Tp.leftSettled && (Op.leftStick = Tp.leftRest.apply(Cp(gp, 0))), Tp.rightSettled && (Op.rightStick = Tp.rightRest.apply(Cp(gp, 2))), Op
        })(Op, pp);
        for (const Zp of this.frameListeners) Zp(rp, op, this.activeInfo)
      }
      readPad(pp) {
        const op = this.readSnapshot(pp);
        return op && (0, Ip.f)(op) ? (0, lp.c)(op) : op
      }
      readSnapshot(pp) {
        if (this.nativeReader) try {
          return this.nativeReader(pp)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, ap.g)(pp)
      }
      isUsable(pp) {
        return !(0, Bp.f)(pp.id) && ("standard" !== pp.mapping ? (this.warnedNonStandardIds.has(pp.id) || (this.warnedNonStandardIds.add(pp.id), console.warn(`Controller "${pp.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(pp.index))
      }
      setActive(pp) {
        this.activeInfo = pp ? {
          index: pp.index,
          id: pp.id,
          family: (0, Tp.d)(pp.id, pp.vendorName)
        } : null;
        for (const op of this.connectionListeners) op(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (pp) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", pp)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Ll))
      }
    }(ap.e, !0);
    ip.listenForConnections()
  },
  11585: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = {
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
  11707: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      g: () => Dp
    });
    var Zp = gp(20),
      Tp = gp(11701);
    let zp = !1;
    const Op = () => zp,
      Dp = pp => {
        pp !== zp && (zp = pp, Zp.e.Zl(Tp.j, zp))
      }
  },
  11703: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      f: () => ap
    });
    var Zp = gp(20),
      Tp = gp(11701);
    let zp = null,
      Op = 0;
    const Dp = () => zp,
      ap = pp => {
        null === pp && null === zp || (zp = null === pp ? null : {
          id: ++Op,
          holdMs: pp
        }, Zp.e.Zl(Tp.m, zp))
      }
  },
  11710: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      e: () => Dp
    });
    var Zp = gp(20),
      Tp = gp(11701);
    let zp = !1;
    const Op = () => zp,
      Dp = pp => {
        pp !== zp && (zp = pp, Zp.e.Zl(Tp.p, zp))
      }
  },
  11810: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => Dp
    });
    var Zp = gp(20),
      Tp = gp(11701);
    let zp = !1;
    const Op = () => zp,
      Dp = pp => {
        pp !== zp && (zp = pp, Zp.e.Zl(Tp.q, zp))
      }
  },
  11642: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    class Zp {
      constructor() {
        this.downAtMs = null
      }
      update(pp, op, gp, Zp) {
        if (pp) return this.downAtMs = gp, null;
        if (null === this.downAtMs) return null;
        const Tp = gp - this.downAtMs >= Zp;
        return op ? Tp ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Tp ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11158: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      f: () => bp,
      h: () => Dp,
      k: () => dp,
      n: () => rp
    });
    var Zp = gp(33),
      Tp = gp(11114),
      zp = gp(11076);
    const Op = (() => {
        try {
          return gp(11161)
        } catch {
          return null
        }
      })(),
      Dp = [...zp.V, "LeftStick", "RightStick"],
      ap = new Map,
      Bp = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Ip = (new Set(Object.values(Bp)), {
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
      lp = (pp, op) => {
        var gp, Zp;
        return null !== (gp = null === (Zp = Ip[Bp[pp]]) || void 0 === Zp ? void 0 : Zp[op]) && void 0 !== gp ? gp : 1
      },
      bp = (pp, op) => {
        const gp = `./${Bp[pp]}/${op}.svg`;
        let Zp = ap.get(gp);
        return void 0 === Zp && (Zp = Op ? Op(gp) : "", ap.set(gp, Zp)), Zp
      },
      jp = new Set,
      qp = [],
      Cp = pp => {
        if (!jp.has(pp)) {
          jp.add(pp);
          for (const op of Dp) {
            const gp = bp(pp, op);
            if (gp) {
              const pp = new Image;
              pp.crossOrigin = "anonymous", pp.src = gp, qp.push(pp)
            }
          }
        }
      },
      ip = "controllerGlyphFamily";
    let Up = null;
    const rp = pp => {
        pp !== Up && (Up = pp, Zp.j.setItem(ip, pp), Cp(pp))
      },
      dp = () => {
        const pp = Zp.j.getItem(ip);
        (0, Tp.g)(pp) && pp !== Up && (Up = pp, Cp(pp))
      }
  },
  11823: (pp, op, gp) => {
    gp.d(op, {
      d: () => Gp,
      f: () => wp
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(1946),
      Op = gp(11100),
      Dp = gp(11067),
      ap = gp(11131),
      Bp = gp(11111);
    const Ip = {
        x: 0,
        y: 0,
        z: 0
      },
      lp = Math.PI / 180,
      bp = pp => Math.hypot(pp.x, pp.y, pp.z),
      jp = (pp, op) => ({
        x: pp.x * op,
        y: pp.y * op,
        z: pp.z * op
      }),
      qp = (pp, op) => ({
        x: pp.x + op.x,
        y: pp.y + op.y,
        z: pp.z + op.z
      }),
      Cp = (pp, op) => ({
        x: pp.x - op.x,
        y: pp.y - op.y,
        z: pp.z - op.z
      }),
      ip = pp => {
        const op = bp(pp);
        return 0 === op ? Ip : jp(pp, 1 / op)
      },
      Up = pp => ({
        min: {
          ...pp
        },
        max: {
          ...pp
        }
      }),
      rp = (pp, op) => ({
        min: {
          x: Math.min(pp.min.x, op.x),
          y: Math.min(pp.min.y, op.y),
          z: Math.min(pp.min.z, op.z)
        },
        max: {
          x: Math.max(pp.max.x, op.x),
          y: Math.max(pp.max.y, op.y),
          z: Math.max(pp.max.z, op.z)
        }
      }),
      dp = (pp, op) => pp.max.x - pp.min.x <= op && pp.max.y - pp.min.y <= op && pp.max.z - pp.min.z <= op;
    class Vp {
      constructor() {
        this.bias = Ip, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ip, this.windowSec = 0
      }
      update(pp) {
        const op = this.gyroRange ? rp(this.gyroRange, pp.gyro) : Up(pp.gyro),
          gp = pp.accel ? this.accelRange ? rp(this.accelRange, pp.accel) : Up(pp.accel) : null;
        if (!dp(op, 1) || gp && !dp(gp, .01)) return void this.restartWindow(pp);
        if (this.gyroRange = op, this.accelRange = gp, this.sum = qp(this.sum, jp(pp.gyro, pp.dtSec)), this.windowSec += pp.dtSec, this.windowSec < 1) return;
        const Zp = jp(this.sum, 1 / this.windowSec);
        if (bp(Zp) > 5) return;
        const Tp = Cp(Zp, this.bias);
        let zp = 0;
        !this.calibrated || this.windowSec >= 3 ? zp = 1 : bp(Tp) <= 1 && (zp = Math.min(1, pp.dtSec / 1)), this.bias = qp(this.bias, jp(Tp, zp)), this.calibrated = this.calibrated || zp > 0
      }
      correct(pp) {
        return Cp(pp, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Ip, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Ip, this.windowSec = 0
      }
      restartWindow(pp) {
        this.gyroRange = Up(pp.gyro), this.accelRange = pp.accel ? Up(pp.accel) : null, this.sum = Ip, this.windowSec = 0
      }
    }
    class vp {
      constructor() {
        this.down = null
      }
      update(pp, op, gp) {
        const Zp = ip(jp(op, -1));
        if (!this.down) return this.down = Zp, Zp;
        const Tp = jp(pp, lp * gp),
          zp = this.down,
          Op = {
            x: zp.x - (Tp.y * zp.z - Tp.z * zp.y),
            y: zp.y - (Tp.z * zp.x - Tp.x * zp.z),
            z: zp.z - (Tp.x * zp.y - Tp.y * zp.x)
          },
          Dp = 0 === bp(Zp) ? 0 : Math.min(1, gp / .25);
        var ap, Bp;
        return this.down = ip((Bp = Dp, qp(ap = Op, jp(Cp(Zp, ap), Bp)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Sp {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(pp, op, gp) {
        const Zp = Math.hypot(pp, op),
          Tp = Math.max(0, Math.min(1, (Zp - 2) / 2)),
          zp = {
            yaw: pp * (1 - Tp),
            pitch: op * (1 - Tp),
            dtSec: gp
          };
        for (this.entries.push(zp), this.windowSec += gp; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Op = 0,
          Dp = 0;
        for (const Bp of this.entries) Op += Bp.yaw * Bp.dtSec, Dp += Bp.pitch * Bp.dtSec;
        const ap = this.windowSec > 0 ? {
          yaw: Op / this.windowSec,
          pitch: Dp / this.windowSec
        } : {
          yaw: zp.yaw,
          pitch: zp.pitch
        };
        return {
          yaw: pp * Tp + ap.yaw,
          pitch: op * Tp + ap.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Rp {
      constructor() {
        this.calibrator = new Vp, this.gravity = new vp, this.smoother = new Sp
      }
      process(pp, op, gp) {
        const Zp = Math.max(0, Math.min(.05, op));
        this.calibrator.update({
          ...pp,
          dtSec: Zp
        });
        const Tp = this.calibrator.correct(pp.gyro);
        let zp = Tp.y;
        "player" === gp && pp.accel && (zp = ((pp, op) => {
          const gp = pp.y * op.y + pp.z * op.z;
          return -Math.sign(gp) * Math.min(1.41 * Math.abs(gp), Math.hypot(pp.y, pp.z))
        })(Tp, this.gravity.update(Tp, pp.accel, Zp)));
        const Op = this.smoother.apply(zp, Tp.x, Zp),
          Dp = ((pp, op) => {
            const gp = Math.hypot(pp, op);
            if (gp >= 1) return {
              yaw: pp,
              pitch: op
            };
            const Zp = gp / 1;
            return {
              yaw: pp * Zp,
              pitch: op * Zp
            }
          })(Op.yaw, Op.pitch);
        return {
          yawDeg: Dp.yaw * Zp,
          pitchDeg: Dp.pitch * Zp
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
    const Fp = (pp, op) => {
      var gp, Zp, Tp;
      const zp = op * lp,
        Op = null !== (gp = pp.beta) && void 0 !== gp ? gp : 0,
        Dp = null !== (Zp = pp.gamma) && void 0 !== Zp ? Zp : 0;
      return {
        x: Op * Math.cos(zp) - Dp * Math.sin(zp),
        y: Op * Math.sin(zp) + Dp * Math.cos(zp),
        z: null !== (Tp = pp.alpha) && void 0 !== Tp ? Tp : 0
      }
    };
    var Ap = gp(11830);
    class yp {
      constructor(pp, op, gp) {
        this.hid = pp, this.sink = op, this.onControllersChanged = gp, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = pp => {
          this.openController(pp.device).catch((pp => {
            console.warn("Could not open motion controller", pp)
          }))
        }, this.onDisconnect = pp => {
          this.opening.has(pp.device) && this.disconnectedWhileOpening.add(pp.device);
          const op = this.controllers.get(pp.device);
          op && (this.forget(op), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const pp = await this.hid.getDevices();
        for (const op of pp) await this.openController(op).catch((pp => {
          console.warn("Could not open motion controller", pp)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const pp of [...this.controllers.values()]) this.forget(pp);
        this.onControllersChanged()
      }
      async request() {
        const pp = await this.hid.requestDevice({
          filters: Ap.i
        });
        let op = 0;
        for (const gp of pp) await this.openController(gp).catch((pp => {
          console.warn("Could not open motion controller", pp), op++
        }));
        return op
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((pp => null !== (0, Ap.f)(pp.vendorId, pp.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((pp => pp.kind))
      }
      forget(pp) {
        pp.device.removeEventListener("inputreport", pp.onReport), this.controllers.get(pp.device) === pp && this.controllers.delete(pp.device)
      }
      async openController(pp) {
        const op = (0, Ap.f)(pp.vendorId, pp.productId);
        if (!op || !this.running || this.controllers.has(pp) || this.opening.has(pp)) return;
        this.opening.add(pp);
        let gp = !1;
        try {
          pp.opened || await pp.open()
        } finally {
          this.opening.delete(pp), gp = this.disconnectedWhileOpening.delete(pp)
        }
        if (gp) return void pp.close().catch((pp => {
          console.debug("Could not close an unplugged motion controller", pp)
        }));
        if (!this.running) return;
        const Zp = {
          device: pp,
          kind: op,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: pp => {
            this.onReport(Zp, pp)
          }
        };
        this.controllers.set(pp, Zp), pp.addEventListener("inputreport", Zp.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Zp)
        } catch (Tp) {
          console.warn(`Could not turn on motion for ${op}`, Tp), this.controllers.get(pp) === Zp && (this.forget(Zp), this.onControllersChanged())
        }
      }
      async enableMotion(pp) {
        let {
          device: op,
          kind: gp
        } = pp;
        if ((0, Ap.g)(gp))
          for (const Zp of Ap.t[gp]) await op.receiveFeatureReport(Zp).catch((pp => {
            console.debug(`Motion controller feature report ${Zp} unavailable`, pp)
          }));
        else
          for (let Zp = 0; Zp < 2; Zp++)
            for (const {
                subcommand: pp,
                args: gp
              }
              of Ap.v) await op.sendReport(Ap.z, (0, Ap.c)(this.switchPacketCounter++, pp, gp)), await new Promise((pp => {
              setTimeout(pp, 60)
            }))
      }
      onReport(pp, op) {
        const gp = (0, Ap.p)(pp.kind, op.reportId, op.data, pp.device.productId);
        if (!gp) return;
        const Zp = null === pp.lastEventMs ? 0 : (op.timeStamp - pp.lastEventMs) / 1e3;
        pp.lastEventMs = op.timeStamp;
        let Tp = gp.dtSec;
        if (null !== Tp && Zp > 0 && (Tp = Math.max(.001, Math.min(.017, Zp / gp.readings.length))), null === Tp && null !== gp.sensorClock && (0, Ap.g)(pp.kind)) {
          const op = (0, Ap.r)(pp.kind, pp.lastClock, gp.sensorClock);
          pp.lastClock = gp.sensorClock, Tp = 0 === op ? null : op
        }
        if (pp.lastReadingMs = op.timeStamp, this.isPreferred(pp, op.timeStamp))
          for (const Op of gp.readings) {
            var zp;
            this.sink(Op, null !== (zp = Tp) && void 0 !== zp ? zp : Zp, `hid${pp.openedOrder}`)
          }
      }
      isPreferred(pp, op) {
        const gp = pp => 1e6 * Ap.l[pp.kind] + pp.openedOrder;
        for (const Zp of this.controllers.values())
          if (Zp !== pp && op - Zp.lastReadingMs < 500 && gp(Zp) < gp(pp)) return !1;
        return !0
      }
    }
    var sp = gp(106);
    const Jp = () => DeviceMotionEvent,
      Lp = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, sp.isMobile)(),
      kp = () => {
        var pp;
        const op = null === (pp = window.screen.orientation) || void 0 === pp ? void 0 : pp.angle;
        return "number" === typeof op ? op : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Mp {
      constructor(pp, op) {
        this.sink = pp, this.onStateChanged = op, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((pp => {
            console.warn("Could not enable the motion sensor", pp)
          }))
        }, this.onMotion = pp => {
          const op = pp.rotationRate;
          if (!op || null === op.alpha && null === op.beta && null === op.gamma) return;
          const gp = null === this.lastEventMs ? 0 : (pp.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = pp.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Fp(op, kp()),
            accel: null
          }, gp, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Jp().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const pp = Jp().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof pp) return void this.listen();
        let op;
        this.disarmGestureRequest();
        try {
          op = await pp.call(DeviceMotionEvent)
        } catch (gp) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), gp
        }
        this.wanted && ("granted" === op ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(pp) {
        this.state !== pp && (this.state = pp, this.onStateChanged())
      }
    }
    const np = "controllerGyroStatusChanged",
      Xp = {
        qm: 0,
        Um: 0
      },
      mp = pp => {
        var op, gp;
        return "undefined" === typeof document || (null === (op = null === (gp = document.featurePolicy) || void 0 === gp ? void 0 : gp.allowsFeature(pp)) || void 0 === op || op)
      };
    class Wp {
      constructor() {
        this.processor = new Rp, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = pp => {
          const op = pp.gyroAiming && Dp.c.hasConnectedPad();
          var gp, Zp;
          op !== this.phoneRunning && (this.phoneRunning = op, op ? null === (gp = this.phone) || void 0 === gp || gp.start() : null === (Zp = this.phone) || void 0 === Zp || Zp.stop());
          if (pp.gyroAiming !== this.running) {
            var Tp, zp;
            if (this.running = pp.gyroAiming, this.running) null === (Tp = this.hid) || void 0 === Tp || Tp.start().catch((pp => {
              console.warn("Could not open motion controllers", pp)
            }));
            else null === (zp = this.hid) || void 0 === zp || zp.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Tp.e.Zl(np, this.getStatus())
        };
        const pp = (() => {
            var pp;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (pp = navigator.hid) && void 0 !== pp ? pp : null
          })(),
          op = mp("hid");
        this.hidBlocked = null !== pp && !op, this.hid = pp && op ? new yp(pp, ((pp, op, gp) => {
          this.lastHidReadingMs = performance.now(), this.feed(pp, op, "player", gp)
        }), this.publishStatus) : null;
        const gp = mp("accelerometer") && mp("gyroscope");
        this.phoneBlocked = Lp() && !gp, this.phone = Lp() && gp ? new Mp(((pp, op, gp) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(pp, op, "local", gp)
        }), this.publishStatus) : null, Tp.e.subscribe(Bp.g, this.syncWithSettings), Dp.c.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Bp.j)()), this.publishStatus()
        })), this.syncWithSettings((0, Bp.j)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var pp, op, gp, Zp;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (pp = null === (op = this.hid) || void 0 === op ? void 0 : op.getConnectedKinds()) && void 0 !== pp ? pp : [],
          phoneMotion: null !== (gp = null === (Zp = this.phone) || void 0 === Zp ? void 0 : Zp.getState()) && void 0 !== gp ? gp : "off",
          padConnected: Dp.c.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var pp;
        await (null === (pp = this.phone) || void 0 === pp ? void 0 : pp.requestPermission())
      }
      drainLookDelta() {
        const pp = performance.now();
        pp - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = pp;
        const op = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const gp = (0, Bp.j)();
        return gp.gyroAiming && (pp => {
          let {
            activation: op,
            isHeld: gp,
            useButton: Zp,
            gyroButton: Tp
          } = pp;
          return "always" === op || gp("aiming" === op ? Zp : Tp)
        })({
          activation: gp.gyroActivation,
          isHeld: pp => ap.b.isButtonHeld(pp),
          useButton: (0, Op.i)("use"),
          gyroButton: gp.gyroButton
        }) ? ((pp, op) => ({
          qm: -pp.yawDeg * op * lp,
          Um: -pp.pitchDeg * op * lp
        }))(op, gp.gyroSensitivity) : Xp
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(pp, op) {
        this.feed(pp, op, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(pp, op, gp, Zp) {
        this.source !== Zp && (this.processor.reset(), this.source = Zp);
        const Tp = this.processor.process(pp, op, gp);
        this.pendingYawDeg += Tp.yawDeg, this.pendingPitchDeg += Tp.pitchDeg
      }
    }
    let cp = null;
    const Gp = () => (cp || (cp = new Wp), cp),
      wp = () => {
        const [pp, op] = (0, Zp.useState)((() => Gp().getStatus()));
        return (0, zp.f)(np, op), (0, Zp.useEffect)((() => {
          op(Gp().getStatus())
        }), []), pp
      }
  },
  11830: (pp, op, gp) => {
    gp.d(op, {
      c: () => vp,
      f: () => ap,
      g: () => Zp,
      i: () => Dp,
      k: () => Bp,
      l: () => Ip,
      p: () => rp,
      r: () => ip,
      t: () => Rp,
      v: () => Sp,
      z: () => dp
    });
    const Zp = pp => "dualShock4" === pp || "dualSense" === pp,
      Tp = 1356,
      zp = 1406,
      Op = [{
        vendorId: Tp,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Tp,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Tp,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Tp,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Tp,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: zp,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: zp,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: zp,
        productId: 8199,
        kind: "joyConRight"
      }],
      Dp = Op.map((pp => {
        let {
          vendorId: op,
          productId: gp
        } = pp;
        return {
          vendorId: op,
          productId: gp
        }
      })),
      ap = (pp, op) => {
        var gp, Zp;
        return null !== (gp = null === (Zp = Op.find((gp => gp.vendorId === pp && gp.productId === op))) || void 0 === Zp ? void 0 : Zp.kind) && void 0 !== gp ? gp : null
      },
      Bp = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Ip = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      lp = 2e3 / 32767,
      bp = 1 / 8192,
      jp = 936 / 13371,
      qp = (pp, op, gp) => ({
        x: pp.getInt16(op, !0) * gp,
        y: pp.getInt16(op + 2, !0) * gp,
        z: pp.getInt16(op + 4, !0) * gp
      }),
      Cp = pp => 0 === pp.x && 0 === pp.y && 0 === pp.z,
      ip = (pp, op, gp) => null === op ? null : "dualShock4" === pp ? 16 * (gp - op & 65535) / 3 / 1e6 : (gp - op >>> 0) / 3 / 1e6,
      Up = (pp, op) => "joyConRight" === op ? {
        x: pp.y,
        y: -pp.z,
        z: -pp.x
      } : {
        x: -pp.y,
        y: pp.z,
        z: -pp.x
      },
      rp = (pp, op, gp, Tp) => Zp(pp) ? ((pp, op, gp, Zp) => {
        const Tp = ((pp, op, gp) => "dualShock4" === pp ? 1 === op && gp >= 63 ? 0 : 17 === op && gp >= 65 ? 2 : null : 1 === op && gp >= 62 ? 0 : 49 === op && gp >= 63 ? 1 : null)(pp, op, gp.byteLength);
        if (null === Tp) return null;
        if (2976 === Zp && 1 === op && 0 !== (4 & gp.getUint8(30))) return null;
        const zp = Tp + ("dualShock4" === pp ? 12 : 15),
          Op = qp(gp, zp, lp),
          Dp = qp(gp, zp + 6, bp);
        return Cp(Op) && Cp(Dp) ? null : {
          readings: [{
            gyro: Op,
            accel: Dp
          }],
          dtSec: null,
          sensorClock: "dualShock4" === pp ? gp.getUint16(Tp + 9, !0) : gp.getUint32(Tp + 27, !0)
        }
      })(pp, op, gp, Tp) : ((pp, op, gp) => {
        if (48 !== op && 49 !== op || gp.byteLength < 48) return null;
        const Zp = [];
        for (let Tp = 0; Tp < 3; Tp++) {
          const op = qp(gp, 12 + 12 * Tp, 244e-6),
            zp = qp(gp, 18 + 12 * Tp, jp);
          if (Cp(zp) && Cp(op)) return null;
          Zp.push({
            gyro: Up(zp, pp),
            accel: Up(op, pp)
          })
        }
        return {
          readings: Zp,
          dtSec: .005,
          sensorClock: null
        }
      })(pp, op, gp),
      dp = 1,
      Vp = [0, 1, 64, 64, 0, 1, 64, 64],
      vp = (pp, op, gp) => new Uint8Array([15 & pp, ...Vp, op, ...gp]),
      Sp = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Rp = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11140: (pp, op, gp) => {
    gp.d(op, {
      b: () => Wp,
      c: () => xp,
      e: () => Sp,
      i: () => jp.j,
      m: () => wp,
      q: () => Gp,
      s: () => Rp,
      t: () => Pp,
      u: () => jp.p,
      x: () => jp.w,
      z: () => Qp,
      C: () => jp.B,
      G: () => Mp
    });
    var Zp = gp(64),
      Tp = gp(18),
      zp = gp(20),
      Op = gp(1946),
      Dp = gp(1662),
      ap = gp(11111),
      Bp = gp(11149),
      Ip = gp(11082),
      lp = gp(11067),
      bp = gp(11158),
      jp = gp(1894),
      qp = gp(11076),
      Cp = gp(11577),
      ip = gp(6509),
      Up = gp(828);
    class rp {
      constructor(pp) {
        this.deps = pp, this.pads = new Map
      }
      observe(pp, op, gp) {
        if (!this.deps.touchOnly) return;
        const Zp = this.pads.get(op.id);
        "proven" !== Zp && gp ? (this.pads.set(op.id, "proven"), void 0 !== Zp && this.deps.onReleased(op, pp, pp.timestampMs - Zp)) : void 0 === Zp && (this.pads.set(op.id, pp.timestampMs), this.deps.onHeld(op, pp)), this.deps.setMayHide("proven" === this.pads.get(op.id))
      }
    }
    const dp = pp => pp.values.flatMap(((pp, op) => pp >= qp.P ? [String(op)] : [])).join(",") || "none",
      Vp = (pp, op, Zp, Tp, zp) => {
        const Op = (0, jp.d)(),
          Dp = document.visibilityState,
          ap = document.hasFocus(),
          Bp = "held" === pp ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => gp(5724))), Promise.resolve().then((() => gp(1682))), Promise.resolve().then((() => gp(848)))]).then((gp => {
          let [{
            logControllerHudHoldToGtag: Ip
          }, {
            logClientLineFromEveryPage: lp
          }, {
            siteUsed: bp
          }] = gp;
          Ip(pp, op.family, null === zp ? void 0 : Math.round(zp / 1e3)), lp(Bp, vp(op, Zp, Tp, zp, Op, Dp, ap, bp))
        }), (() => {}))
      },
      vp = (pp, op, gp, Zp, Tp, zp, Op, Dp) => {
        var ap;
        const Bp = {
          pad_id: pp.id.slice(0, 120),
          pad_family: pp.family,
          pad_mapping: null !== (ap = null === gp || void 0 === gp ? void 0 : gp.mapping) && void 0 !== ap ? ap : "unread",
          pad_axes: gp ? String(gp.axes.length) : "unread",
          pad_buttons: gp ? String(gp.buttons.length) : "unread",
          pressed: dp(op),
          ms_since_touch: null === Tp ? "none" : String(Math.round(op.timestampMs - Tp)),
          visibility: zp,
          focused: String(Op),
          site: Dp
        };
        return null !== Zp && (Bp.held_ms = String(Math.round(Zp))), Bp
      };
    const Sp = pp => !pp.repeat && !(0, Cp.c)(pp.key),
      Rp = "PadHidesCursor";
    let Fp = !1;
    const Ap = pp => {
        pp !== Fp && (Fp = pp, document.documentElement.classList.toggle(Rp, pp))
      },
      yp = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(pp) {
          let op = !1,
            gp = !1;
          pp.values.forEach(((pp, Zp) => {
            const Tp = pp >= (this.buttonsDown[Zp] ? qp.T : qp.P);
            Tp && !this.buttonsDown[Zp] && (op = !0, gp = !0), this.buttonsDown[Zp] = Tp
          }));
          return [pp.leftStick, pp.rightStick].forEach(((pp, Zp) => {
            const Tp = this.stickAnchors[Zp];
            Math.hypot(pp.x, pp.y) < (Tp ? qp.T : .3) ? this.stickAnchors[Zp] = null : (!Tp || Math.hypot(pp.x - Tp.x, pp.y - Tp.y) >= .3) && (this.stickAnchors[Zp] = {
              x: pp.x,
              y: pp.y
            }, op = !0, gp ||= !Tp)
          })), op && (this.lastActivityMs = pp.timestampMs), this.onlyMovedOn = op && !gp, op
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(pp) {
          return !(pp - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((pp => pp)) || this.stickAnchors.some((pp => null !== pp)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((pp => null !== pp))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      sp = (Jp = () => lp.c.getActiveGamepad(), new rp({
        touchOnly: "touchOnly" === (0, Up.e)(),
        setMayHide: jp.s,
        onHeld: (pp, op) => {
          Vp("held", pp, op, Jp(), null)
        },
        onReleased: (pp, op, gp) => {
          Vp("released", pp, op, Jp(), gp)
        }
      }));
    var Jp;
    let Lp = null,
      kp = !1;
    const Mp = () => kp;
    let np = null,
      Xp = !1,
      mp = null;
    const Wp = () => mp;
    let cp = !1;
    const Gp = (pp, op) => {
        if (!yp.observe(pp)) return !1;
        if (sp.observe(pp, op, yp.isStickOffRest()), cp && yp.wasOnlyMoveOn() && !(0, jp.j)()) return !1;
        cp = !1, kp = !1;
        const gp = !(0, jp.j)();
        return gp && (Lp = pp, mp = !Fp && Xp && np ? {
          ...np
        } : null), Xp = !1, (0, jp.p)("gamepad"), Ap(!0), (0, bp.n)((0, ap.n)()), gp
      },
      wp = pp => !(0, jp.j)() || pp === Lp,
      Pp = () => {
        yp.reset()
      },
      Hp = () => {
        const pp = Tp.b.get("activeInputDevice"),
          op = "gamepad" === pp ? lp.c.getActivePad() : null;
        return {
          device: pp,
          inGame: (0, Dp.B)(),
          padMovesMouse: null !== op && (0, Ip.f)(op.id)
        }
      },
      Yp = pp => {
        document.pointerLockElement ? np = null : (np ??= {
          x: 0,
          y: 0
        }, np.x = pp.clientX, np.y = pp.clientY)
      },
      xp = () => {
        const pp = new ip.c,
          op = op => {
            pp.reset(), cp = !1, (0, jp.p)(op)
          },
          gp = pp => {
            if (pp.isTrusted) {
              if (pp instanceof KeyboardEvent) {
                if ((0, jp.n)(pp), !Sp(pp)) return;
                kp = !0
              }
              if (pp instanceof PointerEvent && "touch" === pp.pointerType) return np = null, void op("touch");
              pp instanceof PointerEvent && (Yp(pp), Xp = !0), ("pointerdown" !== pp.type || (pp => {
                let {
                  device: op,
                  inGame: gp,
                  padMovesMouse: Zp
                } = pp;
                return !("gamepad" === op && Zp && gp)
              })(Hp())) && op("keyboardMouse")
            }
          },
          Zp = pp => {
            pp.isTrusted && (np = null, op("touch"))
          },
          Op = pp => {
            pp.isTrusted && "touch" !== pp.pointerType && !pp.relatedTarget && (np = null)
          },
          Dp = gp => {
            if (!gp.isTrusted || "touch" === gp.pointerType) return;
            Yp(gp);
            const Zp = gp.movementX || 0,
              zp = gp.movementY || 0;
            if (0 === Zp && 0 === zp) return;
            if (Xp = !0, Ap(!1), "keyboardMouse" === Tp.b.get("activeInputDevice")) return;
            const Op = yp.isHolding(gp.timeStamp),
              Dp = Hp(),
              ap = (pp => {
                let {
                  device: op,
                  inGame: gp,
                  padMovesMouse: Zp,
                  padHolding: Tp
                } = pp;
                return ("gamepad" !== op || !Zp) && "keyboardMouse" !== op && (gp || !Tp)
              })({
                ...Dp,
                inGame: Dp.inGame && (0, Bp.h)(),
                padHolding: Op
              });
            ap && pp.add(Zp, zp, gp.timeStamp) && (op("keyboardMouse"), cp = yp.isStickOffRest())
          },
          ap = pp => {
            Ap("gamepad" === pp)
          },
          Ip = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", gp, Ip), window.addEventListener("pointerdown", gp, Ip), window.addEventListener("wheel", gp, Ip), window.addEventListener("touchstart", Zp, Ip), window.addEventListener("pointermove", Dp, Ip), window.addEventListener("pointerout", Op, Ip);
        const lp = zp.e.subscribe("appManagerUpdated|activeInputDevice", ap);
        return ap(Tp.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", gp, Ip), window.removeEventListener("pointerdown", gp, Ip), window.removeEventListener("wheel", gp, Ip), window.removeEventListener("touchstart", Zp, Ip), window.removeEventListener("pointermove", Dp, Ip), window.removeEventListener("pointerout", Op, Ip), np = null, zp.e.unsubscribe(lp), Ap(!1)
        }
      },
      Qp = () => {
        const [pp, op] = (0, Zp.useState)(ap.n);
        return (0, Op.f)(ap.d, (() => {
          op((0, ap.n)())
        })), (0, Op.f)(lp.b, (() => {
          op((0, ap.n)())
        })), pp
      }
  },
  11114: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      g: () => Tp
    });
    const Zp = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Tp = pp => Zp.includes(pp)
  },
  11149: (pp, op, gp) => {
    gp.d(op, {
      e: () => Bp,
      h: () => Ip,
      j: () => ap,
      n: () => Dp
    });
    var Zp = gp(18),
      Tp = gp(2147),
      zp = gp(2353);
    const Op = new Map,
      Dp = (pp, op) => (Op.has(pp) && console.warn(`Gameplay blocker "${pp}" registered twice; the newer one replaces it.`), Op.set(pp, op), () => {
        Op.get(pp) === op && Op.delete(pp)
      }),
      ap = () => (0, zp.d)(document.activeElement),
      Bp = function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [op, gp] of Op)
          if (!pp.includes(op) && gp()) return op;
        return null
      },
      Ip = function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Zp.b.get("gameState") && (!(0, Tp.r)() && (!ap() && null === Bp(pp)))
      }
  },
  11076: (pp, op, gp) => {
    gp.d(op, {
      $: () => sp,
      B: () => Lp,
      C: () => Vp,
      G: () => Up,
      J: () => ip,
      L: () => Bp,
      P: () => bp,
      T: () => jp,
      U: () => Tp,
      V: () => Zp,
      Z: () => Sp,
      ab: () => kp,
      c: () => Mp,
      db: () => vp,
      f: () => Jp,
      h: () => Ip,
      i: () => ap,
      m: () => Dp,
      p: () => Fp,
      s: () => rp,
      t: () => Rp,
      v: () => zp,
      y: () => lp,
      z: () => dp
    });
    const Zp = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Tp = Zp.length,
      zp = function() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Tp).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: pp
        }
      },
      Op = Object.fromEntries(Zp.map(((pp, op) => [pp, op]))),
      Dp = pp => Op[pp],
      ap = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Zp = Math.hypot(pp.x, pp.y);
        if (Zp <= op) return {
          x: 0,
          y: 0
        };
        const Tp = Math.min(1, (Zp - op) / Math.max(1e-4, gp - op));
        return {
          x: pp.x / Zp * Tp,
          y: pp.y / Zp * Tp
        }
      },
      Bp = ["exponential", "linear", "boost"],
      Ip = (pp, op) => {
        const gp = Math.hypot(pp.x, pp.y);
        if (0 === gp) return {
          x: 0,
          y: 0
        };
        const Zp = ((pp, op) => {
          const gp = Math.max(0, Math.min(1, pp));
          return "linear" === op ? gp : gp * gp
        })(gp, op);
        return {
          x: pp.x / gp * Zp,
          y: pp.y / gp * Zp
        }
      },
      lp = .5,
      bp = .3,
      jp = .2,
      qp = Dp("LT"),
      Cp = Dp("RT"),
      ip = pp => pp === qp || pp === Cp,
      Up = (pp, op) => {
        const gp = Dp(op);
        return ip(gp) ? pp[gp] > .35 : pp[gp] >= lp
      },
      rp = (pp, op) => pp.map(((pp, gp) => ip(gp) ? op[gp] ? pp > .35 : pp >= .55 : pp >= lp)),
      dp = ["Up", "Down", "Left", "Right"],
      Vp = pp => dp.includes(pp),
      vp = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(pp.x, pp.y) < op ? null : Math.abs(pp.x) > Math.abs(pp.y) ? pp.x > 0 ? "Right" : "Left" : pp.y > 0 ? "Down" : "Up"
      },
      Sp = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Rp = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Fp = ["default", "slow", "off"],
      Ap = 800,
      yp = 250,
      sp = (pp, op) => "off" === op ? null : "slow" === op ? {
        initialDelayMs: Math.max(pp.initialDelayMs, Ap),
        intervalMs: Math.max(pp.intervalMs, yp)
      } : pp;
    class Jp {
      constructor(pp) {
        this.readTiming = pp, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(pp, op) {
        return pp ? this.held ? !!(this.timing && op >= this.nextFireMs) && (this.nextFireMs = op + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = op + (null !== (gp = null === (Zp = this.timing) || void 0 === Zp ? void 0 : Zp.initialDelayMs) && void 0 !== gp ? gp : 0), !0) : (this.held = !1, !1);
        var gp, Zp
      }
      reset() {
        this.held = !1
      }
    }
    const Lp = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      kp = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Mp {
      constructor(pp) {
        this.timer = pp, this.direction = null
      }
      update(pp, op) {
        return pp !== this.direction && (this.timer.reset(), this.direction = pp), this.timer.update(null !== pp, op) ? pp : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11625: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      f: () => zp
    });
    let Zp = -1 / 0;
    const Tp = () => {
        Zp = performance.now()
      },
      zp = pp => performance.now() - Zp < pp
  },
  11580: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      f: () => zp
    });
    var Zp = gp(11111),
      Tp = gp(11076);
    const zp = pp => (0, Tp.$)(pp, (0, Zp.j)().buttonRepeat),
      Op = pp => new Tp.f((() => zp(pp)))
  },
  11123: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      f: () => zp,
      i: () => Dp
    });
    var Zp = gp(20),
      Tp = gp(11111);
    const zp = (pp, op) => "OpenShop" === pp ? "shop" === op : "OpenLobbyLeaderboard" !== pp || "leaderboard" === op;
    let Op = !1;
    const Dp = pp => {
        pp !== Op && (Op = pp, Zp.e.Zl(Tp.d, (0, Tp.j)()))
      },
      ap = () => ((pp, op) => "shop" === pp && op ? "shop" : "leaderboard")((0, Tp.j)().leaderboardButton, Op)
  },
  11119: (pp, op, gp) => {
    gp.d(op, {
      C: () => Dp,
      F: () => vp,
      J: () => bp,
      K: () => jp,
      L: () => lp,
      N: () => Vp,
      Q: () => Bp,
      T: () => Up,
      V: () => yp,
      W: () => dp,
      Y: () => Cp,
      Z: () => ip,
      ab: () => qp,
      b: () => Xp,
      e: () => Wp,
      eb: () => rp,
      fb: () => kp,
      h: () => sp,
      hb: () => zp,
      ib: () => Sp,
      k: () => Op,
      kb: () => mp,
      o: () => Ap,
      ob: () => Fp,
      p: () => Rp,
      r: () => Mp,
      t: () => np,
      w: () => Ip,
      y: () => ap
    });
    var Zp = gp(11103),
      Tp = gp(11076);
    const zp = {
        min: 25,
        max: 500,
        step: 5
      },
      Op = {
        min: 25,
        max: 100,
        step: 5
      },
      Dp = {
        min: 0,
        max: .4,
        step: .01
      },
      ap = {
        min: 25,
        max: 300,
        step: 5
      },
      Bp = {
        min: .5,
        max: 6,
        step: .1
      },
      Ip = (pp, op) => {
        if (!Number.isFinite(pp)) return op.min;
        const gp = op.min + Math.round((pp - op.min) / op.step) * op.step,
          Zp = Math.min(op.max, Math.max(op.min, gp));
        return Math.round(1e3 * Zp) / 1e3
      },
      lp = pp => `${Math.round(pp)}%`,
      bp = pp => lp(100 * pp),
      jp = pp => `${pp.toFixed(1)}\xd7`,
      qp = [{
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
      Cp = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      ip = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Up = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      rp = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      dp = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Vp = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      vp = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Sp = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Rp = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Fp = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Ap = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      yp = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      sp = {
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
      Jp = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Lp = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      kp = Zp.d.map((pp => {
        let {
          group: op,
          actions: gp
        } = pp;
        const Zp = gp.map((pp => ({
          kind: "action",
          action: pp
        })));
        return {
          titleKey: Jp[op],
          rows: "gameplay" === op ? [...Lp, ...Zp] : Zp
        }
      })),
      Mp = Tp.V.filter((pp => "Home" !== pp)),
      np = 1e4;
    class Xp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = pp, this.openButton = op, this.accepts = gp, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(pp, op) {
        var gp;
        this.updateIgnored(pp, op);
        const Zp = op - (null !== (gp = this.startMs) && void 0 !== gp ? gp : op) >= 250;
        for (const Tp of Mp)
          if (Tp !== this.cancelButton && Zp && !this.ignoredUntilMs.has(Tp) && pp.wasPressed(Tp) && this.accepts(Tp)) return {
            kind: "bind",
            button: Tp
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (pp.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = op
        }
        return null === this.cancelDownAtMs ? null : pp.isHeld(this.cancelButton) && op - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : pp.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(pp) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (pp - this.cancelDownAtMs) / 700)
      }
      updateIgnored(pp, op) {
        if (null === this.startMs) {
          this.startMs = op;
          for (const op of Mp) pp.isDown(op) && this.ignoredUntilMs.set(op, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, op + 250)
        }
        for (const [gp, Zp] of this.ignoredUntilMs) {
          const Tp = pp.isDown(gp);
          Zp === 1 / 0 ? Tp || gp !== this.openButton ? Tp || this.ignoredUntilMs.delete(gp) : this.ignoredUntilMs.set(gp, op + 250) : op >= Zp ? this.ignoredUntilMs.delete(gp) : Tp && this.ignoredUntilMs.set(gp, 1 / 0)
        }
      }
    }
    const mp = 6e3;
    class Wp {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(pp, op) {
        let {
          pressed: gp,
          held: Zp
        } = pp;
        if (gp) {
          const pp = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== pp && op - pp < 1500 ? [...this.pressesAtMs, op] : [op], this.pressesAtMs.length >= 3) return 1
        }
        return Zp ? (this.downAtMs ??= op, Math.min(1, (op - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11666: (pp, op, gp) => {
    gp.d(op, {
      b: () => jp,
      e: () => bp,
      h: () => Tp.i,
      l: () => Tp.k,
      o: () => Tp.n,
      p: () => Tp.p
    });
    var Zp = gp(3117),
      Tp = gp(1631);
    const zp = pp => {
        const op = [];
        let gp = pp;
        for (; gp && gp !== document.body;) {
          const pp = getComputedStyle(gp).zIndex;
          "auto" !== pp && op.push(Number(pp) || 0), gp = gp.parentElement
        }
        return op.reverse()
      },
      Op = (pp, op) => {
        const gp = ((pp, op) => {
          const gp = Math.max(pp.length, op.length);
          for (let zp = 0; zp < gp; zp++) {
            var Zp, Tp;
            const gp = (null !== (Zp = pp[zp]) && void 0 !== Zp ? Zp : 0) - (null !== (Tp = op[zp]) && void 0 !== Tp ? Tp : 0);
            if (0 !== gp) return gp
          }
          return 0
        })(zp(pp), zp(op));
        if (0 !== gp) return gp > 0;
        if (pp.contains(op)) return !1;
        if (op.contains(pp)) return !0;
        const Zp = pp.compareDocumentPosition(op);
        return !!(Zp & Node.DOCUMENT_POSITION_PRECEDING) || !(Zp & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Dp = (pp, op) => {
        var gp;
        return null !== (gp = Op(pp.root, op.root)) && void 0 !== gp ? gp : pp.order > op.order
      },
      ap = (pp, op) => op.some((op => !op.contains(pp) && !pp.contains(op) && !0 === Op(op, pp)));
    let Bp = null,
      Ip = null,
      lp = -1;
    const bp = () => {
        var pp;
        const op = null === (pp = document.timeline) || void 0 === pp ? void 0 : pp.currentTime,
          gp = "number" === typeof op ? op : null;
        if (null !== gp && gp === Ip && lp === (0, Tp.b)()) return Bp;
        let zp = null;
        const Op = [],
          bp = [...document.querySelectorAll("[data-pad-covers]")].filter(Zp.q);
        for (const Bp of (0, Tp.e)()) {
          const pp = Bp.getRoot(),
            op = !!pp && (0, Zp.q)(pp) && !ap(pp, bp);
          if (Bp.shown && !op && Op.push(Bp), Bp.shown = op, !pp || !op) continue;
          const gp = {
            layer: Bp,
            root: pp,
            order: Bp.order
          };
          zp && !Dp(gp, zp) || (zp = gp)
        }
        Bp = zp, Ip = gp, lp = (0, Tp.b)();
        for (const Zp of Op)(0, Tp.h)(Zp);
        return Bp
      },
      jp = () => {
        const pp = bp();
        return !(null === pp || void 0 === pp || !pp.layer.close) && (pp.layer.close(), Ip = null, !0)
      }
  },
  11797: (pp, op, gp) => {
    function Zp(pp, op) {
      return 0 === pp.length ? 0 : pp[Math.min(pp.length - 1, Math.floor(op * pp.length))]
    }

    function Tp(pp) {
      return pp.toFixed(1)
    }
    gp.d(op, {
      d: () => Tp,
      e: () => Zp
    })
  },
  11677: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      e: () => Tp
    });
    var Zp = gp(20);
    const Tp = "localBlockBroken";

    function zp() {
      return {
        onPlayerChangeBlock(pp, op, gp, zp, Op, Dp) {
          "Air" === Dp && Zp.e.Zl(Tp)
        }
      }
    }
  },
  11657: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(1582);

    function Tp(pp, op) {
      var gp, Tp;
      try {
        const gp = (0, Zp.d)();
        if ("function" === typeof gp) {
          const Zp = new gp(pp, op);
          if (Zp.type === pp) return Zp
        }
      } catch {}
      const zp = document.createEvent("Event");
      return zp.initEvent(pp, null !== (gp = null === op || void 0 === op ? void 0 : op.bubbles) && void 0 !== gp && gp, null !== (Tp = null === op || void 0 === op ? void 0 : op.cancelable) && void 0 !== Tp && Tp), zp
    }
  },
  11169: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11172: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11179: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11185: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11187: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11192: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11199: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11205: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11212: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11221: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11228: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11230: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11236: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11241: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11244: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11251: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11260: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11263: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11265: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11273: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11276: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11284: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11288: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11295: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11304: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11311: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11315: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11320: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11324: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11327: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11336: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11344: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11347: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11349: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11358: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11364: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11371: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11373: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11377: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11386: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11395: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11403: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11412: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11420: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11426: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11431: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11436: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11440: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11442: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11449: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11452: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11460: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11469: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11476: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11478: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11482: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11487: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11491: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11495: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11498: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11503: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11508: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11517: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11520: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11522: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11525: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11533: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11537: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11541: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11548: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11555: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11559: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11562: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11565: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11570: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11574: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);