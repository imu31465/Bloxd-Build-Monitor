export const id = 38;
export const ids = [38];
export const modules = {
  11084: (OO, yO, EO) => {
    var kO = {
      "./nintendo/A.svg": 11088,
      "./nintendo/B.svg": 11093,
      "./nintendo/Down.svg": 11096,
      "./nintendo/Home.svg": 11099,
      "./nintendo/LB.svg": 11106,
      "./nintendo/LS.svg": 11115,
      "./nintendo/LT.svg": 11122,
      "./nintendo/Left.svg": 11130,
      "./nintendo/LeftStick.svg": 11136,
      "./nintendo/Menu.svg": 11140,
      "./nintendo/RB.svg": 11148,
      "./nintendo/RS.svg": 11150,
      "./nintendo/RT.svg": 11155,
      "./nintendo/Right.svg": 11160,
      "./nintendo/RightStick.svg": 11167,
      "./nintendo/Up.svg": 11169,
      "./nintendo/View.svg": 11174,
      "./nintendo/X.svg": 11180,
      "./nintendo/Y.svg": 11186,
      "./playstation/A.svg": 11195,
      "./playstation/B.svg": 11203,
      "./playstation/Down.svg": 11210,
      "./playstation/Home.svg": 11215,
      "./playstation/LB.svg": 11224,
      "./playstation/LS.svg": 11226,
      "./playstation/LT.svg": 11233,
      "./playstation/Left.svg": 11237,
      "./playstation/LeftStick.svg": 11239,
      "./playstation/Menu.svg": 11241,
      "./playstation/RB.svg": 11249,
      "./playstation/RS.svg": 11254,
      "./playstation/RT.svg": 11258,
      "./playstation/Right.svg": 11266,
      "./playstation/RightStick.svg": 11273,
      "./playstation/Up.svg": 11275,
      "./playstation/View.svg": 11279,
      "./playstation/X.svg": 11286,
      "./playstation/Y.svg": 11288,
      "./steamdeck/A.svg": 11297,
      "./steamdeck/B.svg": 11306,
      "./steamdeck/Down.svg": 11310,
      "./steamdeck/Home.svg": 11315,
      "./steamdeck/LB.svg": 11321,
      "./steamdeck/LS.svg": 11326,
      "./steamdeck/LT.svg": 11334,
      "./steamdeck/Left.svg": 11341,
      "./steamdeck/LeftStick.svg": 11347,
      "./steamdeck/Menu.svg": 11353,
      "./steamdeck/RB.svg": 11359,
      "./steamdeck/RS.svg": 11362,
      "./steamdeck/RT.svg": 11371,
      "./steamdeck/Right.svg": 11375,
      "./steamdeck/RightStick.svg": 11380,
      "./steamdeck/Up.svg": 11386,
      "./steamdeck/View.svg": 11394,
      "./steamdeck/X.svg": 11396,
      "./steamdeck/Y.svg": 11400,
      "./xbox/A.svg": 11409,
      "./xbox/B.svg": 11412,
      "./xbox/Down.svg": 11419,
      "./xbox/Home.svg": 11427,
      "./xbox/LB.svg": 11436,
      "./xbox/LS.svg": 11443,
      "./xbox/LT.svg": 11449,
      "./xbox/Left.svg": 11453,
      "./xbox/LeftStick.svg": 11459,
      "./xbox/Menu.svg": 11463,
      "./xbox/RB.svg": 11471,
      "./xbox/RS.svg": 11473,
      "./xbox/RT.svg": 11481,
      "./xbox/Right.svg": 11487,
      "./xbox/RightStick.svg": 11490,
      "./xbox/Up.svg": 11492,
      "./xbox/View.svg": 11495,
      "./xbox/X.svg": 11498,
      "./xbox/Y.svg": 11504
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 11084
  },
  11572: (OO, yO, EO) => {
    function kO(OO) {
      return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
    }
    EO.d(yO, {
      e: () => kO
    })
  },
  11602: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      f: () => zO,
      g: () => nO,
      k: () => BO
    });
    var kO = EO(2463);

    function LO() {
      var OO, yO;
      return null !== (OO = null === (yO = kO.e.get("_spectatorHud")) || void 0 === yO ? void 0 : yO.watchingId) && void 0 !== OO ? OO : null
    }

    function zO() {
      return null !== LO()
    }

    function nO(OO) {
      return function() {
        zO() || OO(...arguments)
      }
    }

    function dO(OO, yO) {
      if (null === OO || void 0 === OO) return !1;
      const EO = LO();
      return null === EO ? yO(OO) : `${OO}` === `${EO}`
    }

    function BO(OO) {
      let yO = LO();
      return kO.e.subscribe("_spectatorHud", (() => {
        const EO = LO();
        EO !== yO && (yO = EO, OO(EO))
      }))
    }
  },
  11033: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => LO,
      h: () => zO,
      l: () => VO,
      o: () => hO,
      q: () => HO,
      r: () => dO,
      t: () => kO,
      v: () => tO,
      x: () => gO
    });
    const kO = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      LO = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: kO
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      zO = {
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
      nO = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      dO = OO => {
        var yO;
        return null !== (yO = nO.find((yO => yO.includes(OO)))) && void 0 !== yO ? yO : [OO]
      },
      BO = Object.fromEntries(LO.flatMap((OO => {
        let {
          group: yO,
          actions: EO
        } = OO;
        return EO.map((OO => [OO, yO]))
      }))),
      HO = OO => BO[OO],
      QO = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      hO = OO => {
        var yO;
        return [HO(OO), ...null !== (yO = QO[OO]) && void 0 !== yO ? yO : []]
      },
      VO = new Set(["menu", "inventory", "keyboard"]),
      tO = {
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
      gO = new Set(["forward", "backward", "left", "right"])
  },
  11026: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => GO,
      D: () => RO,
      F: () => vO,
      J: () => QO,
      N: () => ZO,
      O: () => mO,
      d: () => UO,
      e: () => cO,
      i: () => VO,
      m: () => tO,
      o: () => sO,
      q: () => pO,
      t: () => JO,
      v: () => KO,
      w: () => jO
    });
    var kO = EO(11033),
      LO = EO(11038),
      zO = EO(11004),
      nO = EO(11055);
    const dO = OO => {
        var yO, EO;
        return null !== (yO = null === (EO = kO.d.find((yO => {
          let [EO] = yO;
          return EO === OO
        }))) || void 0 === EO ? void 0 : EO[1]) && void 0 !== yO ? yO : OO
      },
      BO = (OO, yO) => {
        var EO;
        const LO = dO(yO);
        return null !== (EO = OO[LO]) && void 0 !== EO ? EO : kO.h[LO]
      },
      HO = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((OO => {
        let [yO, EO] = OO;
        return [
          [yO, EO],
          [EO, yO]
        ]
      }))),
      QO = (OO, yO) => null !== OO && void 0 !== OO ? OO : "nintendo" === yO,
      hO = OO => QO((0, LO.i)().swapConfirmBack, (0, LO.l)()) && HO.get(OO) || OO,
      VO = OO => BO((0, LO.i)().bindings, hO(OO)),
      tO = OO => kO.h[dO(hO(OO))],
      gO = Object.keys(kO.h),
      wO = OO => "gameplay" === (0, kO.q)(OO) ? ["gameplay"] : (0, kO.o)(OO),
      bO = (OO, yO) => {
        const EO = wO(yO);
        return wO(OO).some((OO => EO.includes(OO)))
      },
      DO = (OO, yO, EO) => {
        const LO = BO(OO, yO),
          nO = new Set((0, kO.r)(yO)),
          HO = [...nO];
        for (let kO = HO.pop(); kO; kO = HO.pop())
          for (const yO of gO) {
            const zO = BO(OO, yO);
            nO.has(yO) || zO !== EO && zO !== LO || !bO(kO, yO) || (nO.add(yO), HO.push(yO))
          }
        const QO = {
          ...OO
        };
        for (const hO of nO) {
          const yO = BO(OO, hO) === LO ? EO : LO,
            nO = (0, kO.o)(hO).some((OO => kO.l.has(OO)));
          if ((0, zO.D)(yO) && nO) return null;
          QO[dO(hO)] = yO
        }
        for (const zO of Object.keys(QO)) QO[zO] === kO.h[zO] && delete QO[zO];
        return QO
      },
      UO = (OO, yO) => null !== DO((0, LO.i)().bindings, hO(OO), yO),
      RO = (OO, yO) => {
        if (VO(OO) === yO) return !0;
        const EO = DO((0, LO.i)().bindings, hO(OO), yO);
        return !!EO && ((0, LO.m)({
          bindings: EO
        }), !0)
      },
      KO = (OO, yO) => {
        const EO = (0, kO.r)(yO);
        return gO.filter((yO => dO(yO) === yO && !EO.includes(yO) && BO(OO, hO(yO)) !== VO(yO)))
      },
      cO = ["southpaw", "triggersSwapped"],
      FO = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      fO = OO => Object.keys(FO[OO]),
      GO = (OO, yO) => "southpaw" === OO ? yO.swapSticks : fO(OO).every((EO => BO(yO.bindings, EO) === FO[OO][EO])),
      ZO = (OO, yO) => {
        const EO = (0, LO.i)();
        let zO = EO.bindings;
        for (const LO of fO(OO)) {
          const EO = yO ? FO[OO][LO] : kO.h[LO];
          if (zO = DO(zO, LO, EO), !zO) return !1
        }
        return (0, LO.m)({
          swapSticks: "southpaw" === OO ? yO : EO.swapSticks,
          bindings: zO
        }), !0
      },
      vO = () => {
        (0, LO.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      JO = () => (0, LO.i)().swapSticks ? "RightStick" : "LeftStick",
      pO = () => (0, LO.i)().swapSticks ? "LeftStick" : "RightStick",
      mO = OO => (0, LO.i)().swapSticks && (0, zO.D)(OO),
      jO = OO => mO(OO) ? JO() : pO(),
      sO = OO => {
        if (kO.x.has(OO)) return JO();
        const yO = kO.v[OO];
        return yO && ("leaderboard" !== yO || (0, nO.f)(OO, (0, nO.d)())) ? VO(yO) : null
      }
  },
  10997: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      ControllerCategory: () => fd,
      ControllerGlyph: () => FL,
      ControllerRoot: () => Rn,
      PadLobbyShortcuts: () => Nn,
      PadSneakChip: () => vn,
      PadTooltip: () => pn,
      attachPressToContinue: () => Wn,
      getBoundButton: () => QO.i,
      getControllerSettings: () => VO.i,
      getGlyphForNoaAction: () => QO.o,
      getInventoryCursorState: () => Zd,
      getMenuShortcutButton: () => SE,
      getPadGlyphIconName: () => fn,
      getPadGlyphIconUrl: () => Gn,
      getPadRepeatTiming: () => wO.g,
      handOverPadFocus: () => Jd,
      hasActivePad: () => Gd,
      isPadSteppingSlots: () => vd
    });
    const kO = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var LO = EO(1358),
      zO = EO(1710),
      nO = EO(10999),
      dO = EO(74),
      BO = EO(21),
      HO = EO(24),
      QO = EO(11026),
      hO = EO(11062),
      VO = EO(11038),
      tO = EO(11065),
      gO = EO(11004),
      wO = EO(11518),
      bO = EO(11525),
      DO = EO(2070);
    const UO = (OO, yO, EO) => Math.max(yO, Math.min(EO, OO)),
      RO = OO => Math.min(OO.width, OO.height) / 720,
      KO = OO => Math.max(.15, OO);
    class cO {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(OO, yO) {
        const EO = Math.hypot(OO.x, OO.y) >= (OO => Math.max(.3, OO))(yO);
        return this.locked ? (this.locked = EO, !1) : EO
      }
    }
    const FO = (OO, yO) => {
        const EO = UO(yO.dtMs, 0, 100),
          kO = EO / 1e3,
          LO = RO(yO.viewport) * (yO.cursorSpeedPercent / 100),
          zO = (0, gO.i)(yO.stick, KO(yO.moveDeadzone)),
          nO = Math.hypot(zO.x, zO.y),
          dO = ((OO, yO, EO) => {
            if (yO < .3) return 0;
            const kO = EO / 350;
            return yO >= .85 ? Math.min(1, OO + kO) : Math.max(0, OO - kO)
          })(OO.speedRamp, nO, EO);
        let BO = OO.x,
          HO = OO.y;
        if (nO > 0) {
          const OO = .45 + .55 * dO,
            EO = yO.context.overInteractive ? .45 : 1,
            QO = 1400 * (OO => {
              const yO = UO(OO, 0, 1);
              return .3 * yO + .7 * yO * yO
            })(nO) * LO * OO * EO;
          BO += zO.x / nO * QO * kO, HO += zO.y / nO * QO * kO
        }
        const QO = Math.hypot(yO.dpad.x, yO.dpad.y);
        if (QO > 0) {
          const OO = 500 * LO;
          BO += yO.dpad.x / QO * OO * kO, HO += yO.dpad.y / QO * OO * kO
        }
        const hO = yO.context.magnetTarget;
        if (hO && nO < .3 && 0 === QO) {
          const OO = ((OO, yO, EO, kO, LO) => {
            const zO = yO.x - OO.x,
              nO = yO.y - OO.y,
              dO = Math.hypot(zO, nO);
            if (0 === dO) return {
              x: 0,
              y: 0
            };
            const BO = Math.min(dO, LO * (1 - kO / .3));
            let HO = zO / dO * BO,
              QO = nO / dO * BO;
            if (kO > 0) {
              const OO = EO.x / kO,
                yO = EO.y / kO,
                LO = HO * OO + QO * yO;
              LO < 0 && (HO -= LO * OO, QO -= LO * yO)
            }
            return {
              x: HO,
              y: QO
            }
          })({
            x: BO,
            y: HO
          }, hO, zO, nO, 120 * RO(yO.viewport) * kO);
          BO += OO.x, HO += OO.y
        }
        return {
          x: UO(BO, 0, Math.max(0, yO.viewport.width - 1)),
          y: UO(HO, 0, Math.max(0, yO.viewport.height - 1)),
          speedRamp: dO
        }
      },
      fO = OO => {
        const yO = (0, gO.i)(OO, .2);
        return 0 !== yO.x || 0 !== yO.y
      },
      GO = (OO, yO) => {
        const EO = (0, gO.i)(OO, .2),
          kO = Math.hypot(EO.x, EO.y);
        if (0 === kO) return {
          x: 0,
          y: 0
        };
        const LO = kO * kO * 1600,
          zO = UO(yO, 0, 100) / 1e3;
        return {
          x: EO.x / kO * LO * zO,
          y: EO.y / kO * LO * zO
        }
      },
      ZO = (OO, yO) => "y" === yO ? OO.scrollHeight > OO.clientHeight + 1 : OO.scrollWidth > OO.clientWidth + 1,
      vO = (OO, yO) => {
        if (!ZO(OO, yO)) return !1;
        const EO = getComputedStyle(OO),
          kO = "y" === yO ? EO.overflowY : EO.overflowX;
        return "auto" === kO || "scroll" === kO
      },
      JO = (OO, yO, EO) => {
        for (let zO = OO instanceof HTMLElement ? OO : null !== (kO = null === OO || void 0 === OO ? void 0 : OO.parentElement) && void 0 !== kO ? kO : null; zO; zO = zO.parentElement) {
          var kO;
          if (vO(zO, yO)) return zO;
          if (zO === EO) return null
        }
        if (EO) return null;
        const LO = document.scrollingElement;
        return LO instanceof HTMLElement && ZO(LO, yO) ? LO : null
      },
      pO = new WeakMap,
      mO = (OO, yO) => {
        const EO = performance.now(),
          kO = pO.get(OO);
        if (kO && kO.axis === yO && EO - kO.atMs < 500 && (!kO.container || kO.container.isConnected)) return kO.container;
        const LO = jO(OO, yO);
        return pO.set(OO, {
          axis: yO,
          atMs: EO,
          container: LO
        }), LO
      },
      jO = (OO, yO) => {
        let EO = vO(OO, yO) ? OO : null,
          kO = EO ? EO.clientWidth * EO.clientHeight : 0;
        for (const LO of OO.querySelectorAll("*")) {
          const OO = LO.clientWidth * LO.clientHeight;
          OO > kO && vO(LO, yO) && (EO = LO, kO = OO)
        }
        return EO
      },
      sO = (OO, yO, EO) => "y" === yO ? EO < 0 ? OO.scrollTop > 0 : OO.scrollTop + OO.clientHeight < OO.scrollHeight - 1 : EO < 0 ? OO.scrollLeft > 0 : OO.scrollLeft + OO.clientWidth < OO.scrollWidth - 1,
      oO = (OO, yO, EO) => {
        "y" === yO ? OO.scrollBy({
          top: EO,
          behavior: "instant"
        }) : OO.scrollBy({
          left: EO,
          behavior: "instant"
        })
      },
      iO = OO => {
        if (!OO || OO === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const yO = OO.getBoundingClientRect(),
          EO = Math.max(0, yO.left),
          kO = Math.max(0, yO.top);
        return new DOMRect(EO, kO, Math.min(window.innerWidth, yO.right) - EO, Math.min(window.innerHeight, yO.bottom) - kO)
      },
      lO = (OO, yO) => OO.left < yO.right && yO.left < OO.right && OO.top < yO.bottom && yO.top < OO.bottom;
    var TO = EO(58),
      uO = EO(1230),
      qO = EO.n(uO),
      xO = EO(1265);
    let NO = 0,
      IO = !1;
    class YO {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(OO) {
        this.element = OO, this.shownKey = "", this.gap = null
      }
      show(OO) {
        const yO = this.element;
        if (!yO) return;
        const EO = OO ? this.keepOnScreen(yO, OO) : null,
          kO = EO ? `${EO.left},${EO.top},${EO.width},${EO.height}` : "";
        if (kO === this.shownKey) return;
        const LO = "" === this.shownKey;
        this.shownKey = kO, yO.classList.toggle("Visible", null !== EO), EO && (yO.classList.toggle("Snap", LO), yO.style.width = `${EO.width}px`, yO.style.height = `${EO.height}px`, yO.style.transform = `translate(${EO.left}px, ${EO.top}px)`, LO && (yO.offsetWidth, yO.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(OO, yO) {
        var EO;
        const kO = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!IO){IO=!0;const OO=document.createElement("div");OO.setAttribute("aria-hidden","true"),OO.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(OO),new ResizeObserver((()=>{NO++})).observe(OO)}return String(NO)})()}`;
        (null === (EO = this.gap) || void 0 === EO ? void 0 : EO.key) !== kO && (this.gap = {
          px: parseFloat(getComputedStyle(OO).paddingLeft) || 0,
          key: kO
        });
        const LO = this.gap.px + 2,
          zO = Math.max(yO.left, LO),
          nO = Math.max(yO.top, LO),
          dO = Math.min(yO.left + yO.width, window.innerWidth - LO),
          BO = Math.min(yO.top + yO.height, window.innerHeight - LO);
        return dO <= zO || BO <= nO ? yO : {
          left: zO,
          top: nO,
          width: dO - zO,
          height: BO - nO
        }
      }
    }
    const XO = OO => {
      let {
        placer: yO,
        className: EO
      } = OO;
      const kO = (0, TO.useCallback)((OO => {
        yO.setElement(OO)
      }), [yO]);
      return (0, xO.jsx)("div", {
        ref: kO,
        className: qO()("PadReticle", EO),
        "aria-hidden": !0
      })
    };
    var aO = EO(11534);
    const CO = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const PO = new class {
      constructor() {
        this.state = CO, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(OO) {
        if (yO = this.state, EO = OO, (yO.visible || EO.visible) && (yO.visible !== EO.visible || yO.x !== EO.x || yO.y !== EO.y || yO.pressed !== EO.pressed)) {
          var yO, EO;
          this.state = OO;
          for (const yO of this.listeners) yO(OO)
        }
      }
      hide() {
        this.set(CO)
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    };
    var rO = EO(11540);
    const WO = (OO, yO) => {
        let {
          kind: EO,
          holding: kO,
          hasPress: LO,
          hasBack: zO,
          slotHasItem: nO
        } = yO;
        switch (OO) {
          case "primary":
            return "slot" === EO ? "slotPrimary" : "recipe" === EO || "button" === EO ? LO ? "pressPrimary" : "click" : "textField" === EO ? "openKeyboard" : null;
          case "secondary":
            return "slot" === EO ? "slotSecondary" : "button" !== EO && "recipe" !== EO || !LO ? null : "pressSecondary";
          case "quickMove":
            return "slot" === EO && nO ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === EO && nO && !kO ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return kO ? "cancel" : zO ? "pressBack" : "close"
        }
      },
      AO = OO => {
        const yO = [];
        if (OO.hotbarPicking) return yO.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), yO.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), yO;
        if (OO.holding) "slot" === OO.kind ? (yO.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), yO.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === OO.kind && yO.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), yO.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), yO.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), OO.openButtonCloses && yO.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var EO;
          "slot" === OO.kind && OO.slotHasItem ? (yO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), yO.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), yO.push({
            actions: ["inventoryQuickMove"],
            labelKey: OO.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), yO.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), yO.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== OO.kind && "recipe" !== OO.kind || !OO.pressHints ? "button" === OO.kind || "recipe" === OO.kind ? yO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === OO.kind && yO.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (OO.pressHints.primary && yO.push({
            actions: ["inventoryPrimary"],
            labelKey: OO.pressHints.primary
          }), OO.pressHints.secondary && yO.push({
            actions: ["inventorySecondary"],
            labelKey: OO.pressHints.secondary
          }));
          const kO = null === (EO = OO.pressHints) || void 0 === EO ? void 0 : EO.back;
          kO && yO.push({
            actions: ["inventoryClose"],
            labelKey: kO
          });
          const LO = [];
          OO.openButtonCloses && LO.push("inventory"), kO || LO.push("inventoryClose"), LO.length > 0 && yO.push({
            actions: LO,
            labelKey: "inventoryClose"
          })
        }
        return yO.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), OO.hasCategories ? yO.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : OO.hasList && yO.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), yO
      };
    var eO = EO(11545),
      SO = EO(2937);
    class MO {
      constructor(OO) {
        this.probes = OO, this.byContainer = new Map, this.byParent = new Map
      }
      find(OO, yO) {
        const EO = JO(OO, "y", yO);
        if (!EO) return null;
        let kO = this.byContainer.get(EO);
        return kO || (this.probes.push({
          element: EO,
          rect: ky(EO.getBoundingClientRect())
        }), kO = {
          container: EO,
          box: iO(EO),
          group: Ey(EO)
        }, this.byContainer.set(EO, kO)), kO
      }
      findForParent(OO, yO) {
        let EO = this.byParent.get(OO);
        return void 0 === EO && (EO = this.find(OO, yO), this.byParent.set(OO, EO)), EO
      }
    }
    const Oy = new WeakMap;
    let yy = 0;
    const Ey = OO => {
        let yO = Oy.get(OO);
        return yO || (yO = "el:" + yy++, Oy.set(OO, yO)), yO
      },
      ky = OO => ({
        left: OO.left,
        top: OO.top,
        width: OO.width,
        height: OO.height
      }),
      Ly = OO => OO.width > 0 && OO.height > 0,
      zy = (OO, yO) => Ly(OO) && OO.left + OO.width > 0 && OO.top + OO.height > 0 && OO.left < yO.width && OO.top < yO.height,
      ny = (OO, yO, EO) => {
        const kO = OO.top + OO.height / 2;
        return zy(OO, yO) && (!EO || kO >= EO.top && kO <= EO.bottom)
      },
      dy = OO => ({
        x: OO.left + OO.width / 2,
        y: OO.top + OO.height / 2
      }),
      By = (OO, yO, EO) => OO < 0 ? EO >= 0 ? 0 : yO - 1 : ((OO + EO) % yO + yO) % yO,
      Hy = OO => "Left" === OO || "Right" === OO,
      Qy = (OO, yO, EO) => {
        const kO = Hy(EO),
          LO = kO ? OO.top : OO.left,
          zO = kO ? OO.height : OO.width,
          nO = kO ? yO.top : yO.left,
          dO = kO ? yO.height : yO.width,
          BO = Math.max(0, Math.max(nO - (LO + zO), LO - (nO + dO)));
        return zO > 1.5 * dO ? {
          gap: BO,
          offset: Math.max(0, nO - LO) + .1 * Math.max(0, LO - nO)
        } : {
          gap: BO,
          offset: Math.abs(nO + dO / 2 - (LO + zO / 2))
        }
      },
      hy = (OO, yO, EO) => {
        const kO = ((OO, yO, EO) => {
          const kO = dy(OO),
            LO = dy(yO),
            zO = Hy(EO) ? Math.min(OO.width, yO.width) / 4 : Math.min(OO.height, yO.height) / 4;
          switch (EO) {
            case "Right":
              return LO.x - kO.x >= zO ? Math.max(0, yO.left - (OO.left + OO.width)) : null;
            case "Left":
              return kO.x - LO.x >= zO ? Math.max(0, OO.left - (yO.left + yO.width)) : null;
            case "Down":
              return LO.y - kO.y >= zO ? Math.max(0, yO.top - (OO.top + OO.height)) : null;
            case "Up":
              return kO.y - LO.y >= zO ? Math.max(0, OO.top - (yO.top + yO.height)) : null
          }
        })(OO, yO, EO);
        if (null === kO) return null;
        const LO = Qy(OO, yO, EO);
        return kO + 3 * LO.gap + .5 * LO.offset
      },
      Vy = (OO, yO) => yO.visible || null !== yO.scrollGroup && yO.scrollGroup === OO.scrollGroup,
      ty = (OO, yO, EO, kO) => {
        let LO = null,
          zO = 1 / 0;
        for (const nO of yO) {
          if (nO.key === OO.key || !Vy(OO, nO) || !kO(nO)) continue;
          const yO = hy(OO.rect, nO.rect, EO);
          null !== yO && yO < zO && (LO = nO, zO = yO)
        }
        return LO
      },
      gy = (OO, yO, EO) => {
        const kO = ty(OO, yO, EO, (() => !0));
        if (!kO || Hy(EO) || null === OO.scrollGroup || kO.scrollGroup === OO.scrollGroup) return kO;
        const LO = ty(OO, yO, EO, (yO => 0 === Qy(OO.rect, yO.rect, EO).gap));
        return null !== LO && void 0 !== LO ? LO : kO
      },
      wy = (OO, yO, EO) => {
        let kO = null,
          LO = 1 / 0;
        for (const zO of yO) {
          if (!zO.visible || EO && !EO(zO)) continue;
          const yO = dy(zO.rect),
            nO = Math.hypot(yO.x - OO.x, yO.y - OO.y);
          nO < LO && (kO = zO, LO = nO)
        }
        return kO
      },
      by = OO => {
        const {
          rect: yO,
          clip: EO
        } = OO;
        if (!EO) return yO;
        const kO = Math.max(yO.left, EO.left),
          LO = Math.max(yO.top, EO.top);
        return {
          left: kO,
          top: LO,
          width: Math.min(yO.left + yO.width, EO.left + EO.width) - kO,
          height: Math.min(yO.top + yO.height, EO.top + EO.height) - LO
        }
      },
      Dy = (OO, yO) => yO.x >= OO.left && yO.x < OO.left + OO.width && yO.y >= OO.top && yO.y < OO.top + OO.height,
      Uy = (OO, yO) => {
        let EO = null,
          kO = 1 / 0;
        for (const LO of yO) {
          const yO = by(LO);
          (LO.visible || LO.clip) && Dy(yO, OO) && (yO.width * yO.height < kO && (EO = LO, kO = yO.width * yO.height))
        }
        return EO
      },
      Ry = OO => {
        let yO = null;
        for (const EO of OO) {
          if (!EO.visible) continue;
          if (!yO) {
            yO = EO;
            continue
          }
          const OO = Math.min(yO.rect.height, EO.rect.height) / 2,
            kO = EO.rect.top - yO.rect.top;
          (kO < -OO || Math.abs(kO) <= OO && EO.rect.left < yO.rect.left) && (yO = EO)
        }
        return yO
      },
      Ky = (OO, yO, EO, kO, LO) => {
        const zO = LO % yO,
          nO = Math.floor(LO / yO);
        return {
          left: OO.left + zO * EO,
          top: OO.top + nO * kO,
          width: OO.width,
          height: OO.height
        }
      },
      cy = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Fy = ".LazyLoadedItemWrapper",
      fy = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Gy = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Zy = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      vy = OO => OO.hasAttribute("data-inven-idx") ? "slot" : OO.hasAttribute("data-recipe-key") ? "recipe" : OO.hasAttribute("data-craft-ingredient") || (0, SO.w)(OO) ? "info" : (0, aO.L)(OO) ? "textField" : "button",
      Jy = (OO, yO) => "slot" === yO ? Number(OO.getAttribute("data-inven-idx")) : null,
      py = OO => OO.matches(Fy) ? OO.querySelector(fy) : OO,
      my = OO => {
        var yO, EO;
        return {
          element: OO,
          recipe: null !== (yO = OO && (null === (EO = py(OO)) || void 0 === EO ? void 0 : EO.getAttribute("data-recipe-key"))) && void 0 !== yO ? yO : null
        }
      },
      jy = OO => {
        const yO = py(OO);
        if (!yO) return {
          kind: "pending",
          idx: null
        };
        const EO = vy(yO);
        return {
          kind: EO,
          idx: Jy(yO, EO)
        }
      },
      sy = OO => {
        const yO = [];
        for (const [EO, kO] of Gy) {
          OO.matches(kO) && yO.push([EO, OO]);
          for (const LO of OO.querySelectorAll(kO)) yO.push([EO, LO])
        }
        return yO
      },
      oy = (OO, yO) => {
        for (const [EO, kO] of OO)
          if (kO.contains(yO)) return EO;
        return "other"
      },
      iy = (OO, yO, EO, kO, LO, zO, nO, dO) => {
        var BO;
        const HO = OO.children,
          QO = ky(HO[0].getBoundingClientRect()),
          hO = [{
            element: HO[0],
            rect: QO
          }];
        if (zO.push(hO[0]), 0 === QO.width || 0 === QO.height) return;
        let VO = 1;
        for (; VO < HO.length && Math.abs(HO[VO].getBoundingClientRect().top - QO.top) < 1;) VO++;
        const tO = OO => {
            const yO = {
              element: HO[OO],
              rect: ky(HO[OO].getBoundingClientRect())
            };
            return zO.push(yO), hO.push(yO), yO.rect
          },
          gO = VO > 1 ? tO(1).left - QO.left : QO.width,
          wO = HO.length > VO ? tO(VO).top - QO.top : QO.height,
          bO = nO.find(OO, yO);
        let DO = null;
        if (bO) {
          var UO;
          const {
            container: OO,
            box: yO
          } = bO;
          DO = null !== (UO = dO.get(OO)) && void 0 !== UO ? UO : null, DO || (DO = {
            top: OO.scrollTop,
            left: OO.scrollLeft,
            box: yO,
            viewport: kO,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, dO.set(OO, DO)), DO.probes.push(...hO)
        }
        const RO = LO.length;
        for (let fO = 0; fO < HO.length; fO++) {
          var KO, cO, FO;
          const OO = HO[fO],
            yO = Ky(QO, VO, gO, wO, fO),
            zO = OO.firstElementChild ? OO.querySelector(fy) : null,
            nO = zO ? vy(zO) : "pending";
          LO.push({
            key: Ey(OO),
            rect: yO,
            panel: EO,
            scrollGroup: null !== (KO = null === bO || void 0 === bO ? void 0 : bO.group) && void 0 !== KO ? KO : null,
            visible: ny(yO, kO, null === bO || void 0 === bO ? void 0 : bO.box),
            clip: null !== (cO = null === bO || void 0 === bO ? void 0 : bO.box) && void 0 !== cO ? cO : null,
            element: OO,
            kind: nO,
            idx: zO ? Jy(zO, nO) : null,
            scrollContainer: null !== (FO = null === bO || void 0 === bO ? void 0 : bO.container) && void 0 !== FO ? FO : null
          })
        }
        null === (BO = DO) || void 0 === BO || BO.targets.push(...LO.slice(RO))
      },
      ly = OO => OO instanceof Element && null !== OO.closest(Fy),
      Ty = OO => null !== OO.scrollContainer && ly(OO.element);
    class uy {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(OO, yO, EO, kO) {
        this.latched = {
          source: OO,
          focusKey: yO,
          sinceMs: EO,
          hold: {
            id: ++this.presses,
            holdMs: kO
          }
        }
      }
      update(OO, yO, EO) {
        const kO = this.latched;
        return kO ? OO && yO === kO.focusKey ? EO - kO.sinceMs < kO.hold.holdMs ? null : (this.latched = null, kO.source) : (this.latched = null, null) : null
      }
      getHold() {
        var OO, yO;
        return null !== (OO = null === (yO = this.latched) || void 0 === yO ? void 0 : yO.hold) && void 0 !== OO ? OO : null
      }
      reset() {
        this.latched = null
      }
    }
    var qy = EO(11552);
    const xy = {
        kind: "none"
      },
      Ny = OO => ({
        x: OO.clientX,
        y: OO.clientY
      }),
      Iy = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Yy {
      constructor() {
        this.hovered = xy, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(OO, yO, EO, kO, LO) {
        const zO = null !== yO ? {
            kind: "slot",
            idx: yO
          } : EO ? {
            kind: "element",
            element: EO
          } : xy,
          nO = `${LO}|${Math.round(kO.clientX)},${Math.round(kO.clientY)}`,
          dO = (BO = this.hovered, HO = zO, "slot" === BO.kind && "slot" === HO.kind ? BO.idx === HO.idx : "element" === BO.kind && "element" === HO.kind ? BO.element === HO.element : BO.kind === HO.kind);
        var BO, HO;
        if (dO && nO === this.signature) return;
        const QO = !dO || LO !== this.holding || "" === this.signature;
        this.signature = nO, this.holding = LO, this.lastPoint = kO;
        const hO = this.hovered;
        if (this.hovered = zO, "slot" === zO.kind) return this.leaveElement(hO, null, kO), void(QO ? OO.hover(zO.idx, kO) : OO.moveTo(kO));
        if (dO) return void("element" === zO.kind ? (0, aO.q)(zO.element, zO.element, Ny(kO)) : OO.hover(null, kO));
        OO.hover(null, kO);
        const VO = "element" === zO.kind ? zO.element : null;
        "element" === hO.kind ? (0, aO.q)(hO.element, VO, Ny(kO)) : VO && (0, aO.q)(null, VO, Ny(kO))
      }
      invalidate() {
        this.signature = ""
      }
      clear(OO) {
        const yO = this.hovered;
        this.hovered = xy, this.signature = "", "none" !== yO.kind && (this.leaveElement(yO, null, this.lastPoint), OO && "slot" === yO.kind && OO.hover(null, this.lastPoint))
      }
      leaveElement(OO, yO, EO) {
        "element" === OO.kind && (0, aO.q)(OO.element, yO, Ny(EO))
      }
    }
    class Xy {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(OO, yO) {
        fO(OO) && (this.lastTiltedMs = yO)
      }
      allowsClick(OO) {
        return OO - this.lastTiltedMs > 150
      }
    }
    class ay {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(OO) {
        return 0 !== (0, gO.i)(OO, .2).y
      }
      step(OO, yO, EO) {
        OO !== this.container && (this.container = OO, this.remainder = 0);
        const kO = GO(yO, EO).y;
        if (0 === kO) return this.remainder = 0, !1;
        const LO = this.remainder + kO,
          zO = Math.trunc(LO);
        if (this.remainder = LO - zO, 0 === zO) return !1;
        const nO = OO.scrollTop;
        return OO.scrollTop = nO + zO, OO.scrollTop !== nO
      }
      current() {
        var OO;
        return null !== (OO = this.container) && void 0 !== OO && OO.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Cy = EO(11559);
    const Py = "[data-pad-inventory-default]",
      ry = ".HotBarGameItemsContainer .InvenItem.Selected",
      Wy = {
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
      Ay = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      ey = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Sy = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      My = [...ey, ...Sy],
      OE = () => {
        return OO = (0, QO.i)("inventory"), !My.map(QO.i).includes(OO) && !(0, gO.D)(OO);
        var OO
      },
      yE = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      EE = (OO, yO) => {
        const EO = !(null === yO || void 0 === yO || !yO.isHolding());
        return function(OO, yO) {
          const EO = OO.find((OO => OO.visible && yO(OO)));
          if (EO) return EO;
          for (var kO = arguments.length, LO = new Array(kO > 2 ? kO - 2 : 0), zO = 2; zO < kO; zO++) LO[zO - 2] = arguments[zO];
          for (const nO of LO) {
            const yO = Ry(OO.filter(nO));
            if (yO) return yO
          }
          return Ry(OO)
        }(OO, (OO => {
          const {
            element: yO
          } = OO;
          return yO.matches(Py) || null !== yO.querySelector(Py) || yO.matches(ry)
        }), (OO => "slot" === OO.kind ? EO || null !== OO.idx && !(null === yO || void 0 === yO || !yO.hasItemAt(OO.idx)) : "recipe" === OO.kind || "pending" === OO.kind), (OO => "slot" === OO.kind || "button" === OO.kind))
      };
    class kE {
      constructor() {
        this.set = null, this.observer = new MutationObserver((OO => {
          OO.some((OO => !ly(OO.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = OO => {
          this.scrolled(OO.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const OO = [],
              yO = [];
            let EO = !1;
            const kO = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              LO = new Map,
              zO = new MO(yO);
            for (const hO of document.querySelectorAll(cy)) {
              const QO = sy(hO);
              EO ||= null !== hO.querySelector(".CreativeCategoryTab");
              for (const EO of hO.querySelectorAll(`${Fy}:first-child`)) {
                const nO = EO.parentElement;
                iy(nO, hO, oy(QO, nO), kO, OO, yO, zO, LO)
              }
              for (const EO of hO.querySelectorAll(fy)) {
                var nO, dO, BO, HO;
                if (EO.closest(Fy) || EO.closest("[data-pad-ignore]")) continue;
                const VO = null === (nO = EO.parentElement) || void 0 === nO ? void 0 : nO.closest(fy);
                if (VO && hO.contains(VO)) continue;
                const tO = vy(EO),
                  gO = Jy(EO, tO);
                if (-1 === gO) continue;
                const wO = ky(EO.getBoundingClientRect());
                yO.push({
                  element: EO,
                  rect: wO
                });
                const bO = zO.findForParent(EO.parentElement, hO),
                  DO = bO && !LO.has(bO.container) ? bO : null;
                (DO ? Ly(wO) : zy(wO, kO)) && OO.push({
                  key: Ey(EO),
                  rect: wO,
                  panel: oy(QO, EO),
                  scrollGroup: null !== (dO = null === DO || void 0 === DO ? void 0 : DO.group) && void 0 !== dO ? dO : null,
                  visible: ny(wO, kO, null === DO || void 0 === DO ? void 0 : DO.box),
                  clip: null !== (BO = null === DO || void 0 === DO ? void 0 : DO.box) && void 0 !== BO ? BO : null,
                  element: EO,
                  kind: tO,
                  idx: gO,
                  scrollContainer: null !== (HO = null === DO || void 0 === DO ? void 0 : DO.container) && void 0 !== HO ? HO : null
                })
              }
            }
            for (const [hO, VO] of LO) VO.holdsOthers = yO.some((OO => OO.element !== hO && hO.contains(OO.element) && !OO.element.closest(Fy)));
            const QO = new Map;
            for (const hO of OO) QO.set(hO.element, hO);
            return {
              targets: OO,
              byElement: QO,
              hasCategories: EO,
              probes: yO,
              scrollers: LO
            }
          })(), this.observer.disconnect();
          for (const OO of document.querySelectorAll(cy)) this.observer.observe(OO, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(OO) {
        !this.set || OO instanceof Element && ((OO, yO) => {
          const EO = OO.scrollers.get(yO);
          if (!EO || EO.holdsOthers || yO.scrollLeft !== EO.left) return !1;
          const kO = yO.scrollTop - EO.top;
          if (0 === kO) return !0;
          EO.top = yO.scrollTop;
          for (const LO of EO.probes) LO.rect.top -= kO;
          for (const LO of EO.targets) LO.rect.top -= kO, LO.visible = ny(LO.rect, EO.viewport, EO.box);
          return !0
        })(this.set, OO) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((OO => {
          return yO = OO.rect, EO = OO.element.getBoundingClientRect(), !(yO.left === EO.left && yO.top === EO.top && yO.width === EO.width && yO.height === EO.height);
          var yO, EO
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const LE = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(gO.x.map((OO => [OO, (0, wO.c)(gO.z)]))), this.stickRepeat = new gO.b((0, wO.c)(gO.Z)), this.pageUpTimer = (0, wO.c)(gO.U), this.pageDownTimer = (0, wO.c)(gO.U), this.stickGate = new cO, this.pointer = null, this.activePress = null, this.dropLatch = new uy, this.scroller = new ay, this.scrollStickClick = new Xy, this.hover = new Yy, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new YO, this.targets = new kE, this.hasCategories = !1, this.wasShowing = !1, this.state = qy.c, this.isActive = () => (0, eO.i)(), this.isShowing = () => "inventory" === hO.e.getActiveConsumerName() && (0, tO.i)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, eO.g)()), (0, eO.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var OO;
            this.reopenSlotIdx = null !== (OO = this.focused ? jy(this.focused).idx : null) && void 0 !== OO ? OO : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, eO.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = OO => {
            (0, dO.unstable_batchedUpdates)((() => {
              this.frame(OO)
            }))
          }, this.shouldBlockRealPointer = OO => OO.isTrusted && !(0, DO.m)(OO) && this.isShowing(), this.noteRealPointer = OO => {
            OO instanceof MouseEvent && OO.isTrusted && !(0, DO.m)(OO) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = OO.clientX, this.lastRealPointer.y = OO.clientY)
          }, this.wakePressActs = OO => {
            var yO;
            return OO === (0, QO.i)("inventoryClose") ? !(null !== (yO = (0, eO.g)()) && void 0 !== yO && yO.isHolding()) : !(OO !== (0, QO.i)("inventory") || !OE()) || ((0, gO.D)(OO) ? this.isNavButton(OO) : Sy.some((yO => (0, QO.i)(yO) === OO)))
          }
        }
        frame(OO) {
          var yO, EO, kO, LO, zO;
          const nO = (0, eO.g)();
          if (!(0, tO.i)()) return void(this.wasShowing && (this.endInteraction(nO), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), OO.wokeDevice && this.focusWakePointer(!(null === nO || void 0 === nO || !nO.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, VO.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const dO = performance.now();
          this.handleNavigation(OO, dO), this.handlePanels(OO), this.handlePaging(OO, dO), this.handleScroll(OO), this.handleButtons(OO, dO, nO), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const BO = this.ensureFocus(),
            HO = this.focusContext(nO);
          this.ring.show(BO);
          const hO = "slot" === HO.kind ? HO.idx : null,
            gO = null !== (yO = null === (EO = HO.actionElement) || void 0 === EO ? void 0 : EO.querySelector(".DoCraftItem")) && void 0 !== yO ? yO : HO.actionElement;
          this.pointer ? (this.hover.sync(nO, hO, gO, ((OO, yO) => {
            const EO = yO ? Iy() : 0;
            return {
              clientX: OO.x - EO,
              clientY: OO.y - EO
            }
          })(this.pointer, HO.holding), HO.holding), PO.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: OO.isHeld((0, QO.i)("inventoryPrimary"))
          })) : BO && this.focused && this.hover.sync(nO, hO, gO, ((OO, yO) => {
            if (!yO) return {
              clientX: OO.left + OO.width - 10,
              clientY: OO.top + OO.height / 2 - 10
            };
            const EO = Iy();
            return {
              clientX: OO.left + OO.width / 2 - EO,
              clientY: OO.top + OO.height / 2 - EO
            }
          })(BO, HO.holding), HO.holding), this.publishState({
            showing: !0,
            kind: HO.kind,
            holding: HO.holding,
            slotHasItem: HO.slotHasItem,
            pressHints: null !== (kO = null === (LO = HO.press) || void 0 === LO ? void 0 : LO.hints) && void 0 !== kO ? kO : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Ty(this.focusTarget),
            openButtonCloses: OE(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === HO.kind && !(null === (zO = HO.actionElement) || void 0 === zO || !zO.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(OO) {
          var yO;
          const EO = (0, tO.c)();
          if (!EO) return;
          this.targets.revalidate();
          const kO = this.getTargets().targets;
          this.setFocus(null !== (yO = Uy(EO, kO)) && void 0 !== yO ? yO : OO ? wy(EO, kO, (OO => {
            let {
              rect: yO
            } = OO;
            const kO = Math.max(yO.left - EO.x, 0, EO.x - (yO.left + yO.width)),
              LO = Math.max(yO.top - EO.y, 0, EO.y - (yO.top + yO.height));
            return Math.hypot(kO, LO) <= Math.min(yO.width, yO.height) / 2
          })) : null, !1), "cursor" === (0, VO.i)().inventoryNavigation && (this.pointer = {
            x: EO.x,
            y: EO.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const OO = this.lastRealPointer;
          if (!OO || "keyboardMouse" !== BO.e.get("activeInputDevice")) return;
          const yO = document.elementFromPoint(OO.x, OO.y);
          yO && (0, aO.q)(null, yO, OO)
        }
        endInteraction(OO) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const yO of this.dpadTimers.values()) yO.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(OO), this.ring.hide(), this.releasePointer(), this.publishState(qy.c)
        }
        getTargets() {
          const OO = this.targets.get();
          return this.hasCategories = OO.hasCategories, OO
        }
        currentTarget() {
          var OO;
          return this.focused && null !== (OO = this.getTargets().byElement.get(this.focused)) && void 0 !== OO ? OO : null
        }
        readFocusRect() {
          const OO = this.focused;
          if (null === OO || void 0 === OO || !OO.isConnected || !OO.closest(cy)) return null;
          const yO = OO.getBoundingClientRect();
          return yO.width > 0 && yO.height > 0 ? {
            left: yO.left,
            top: yO.top,
            width: yO.width,
            height: yO.height
          } : null
        }
        ensureFocus() {
          const OO = this.readFocusRect();
          if (OO || this.pointer) return OO;
          const {
            targets: yO,
            byElement: EO
          } = this.getTargets();
          let kO = null,
            LO = !1;
          if (this.lastRect) kO = wy(dy(this.lastRect), yO);
          else {
            var zO, nO;
            const OO = ((OO, yO) => {
                const EO = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return EO ? EE(OO.filter((OO => EO.contains(OO.element))), yO) : null
              })(yO, (0, eO.g)()),
              dO = yO.find((OO => null !== OO.idx && OO.idx === this.reopenSlotIdx)),
              BO = document.querySelector(ry);
            LO = null !== OO || void 0 !== dO, kO = null !== (zO = null !== (nO = null !== OO && void 0 !== OO ? OO : dO) && void 0 !== nO ? nO : BO && EO.get(BO)) && void 0 !== zO ? zO : Ry(yO)
          }
          return this.setFocus(kO, LO), this.lastRect
        }
        setFocus(OO) {
          let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          OO && (this.focused = OO.element, this.focusTarget = OO, this.panelMemory.set(OO.panel, OO.element), yO && OO.scrollContainer && ((OO, yO) => {
            const EO = OO.getBoundingClientRect(),
              kO = iO(yO),
              LO = yO.scrollTop;
            return EO.top < kO.top ? yO.scrollTop -= kO.top - EO.top : EO.bottom > kO.bottom && (yO.scrollTop += EO.bottom - kO.bottom), yO.scrollTop !== LO
          })(OO.element, OO.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, VO.i)().inventoryNavigation) {
              if (this.lastRect) {
                const OO = dy(this.lastRect);
                this.pointer = {
                  x: OO.x,
                  y: OO.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const OO = this.lastRect ? dy(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: OO.x,
            y: OO.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, PO.hide()
        }
        hoverAtPointer() {
          var OO;
          const yO = Uy(this.pointer, this.getTargets().targets);
          this.focusTarget = yO, (null === yO || void 0 === yO ? void 0 : yO.element) !== this.focused && (this.focused = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.element) && void 0 !== OO ? OO : null, yO && (this.panelMemory.set(yO.panel, yO.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(OO, yO) {
          const EO = this.focusTarget,
            kO = EO && (0, VO.i)().cursorMagnetism ? dy(by(EO)) : null;
          this.pointer = FO(this.pointer, {
            stick: OO.leftStick,
            moveDeadzone: (0, VO.i)().moveDeadzone,
            dpad: yO,
            dtMs: OO.dtMs,
            cursorSpeedPercent: (0, VO.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: kO
            }
          })
        }
        move(OO) {
          this.targets.revalidate();
          const yO = this.currentTarget();
          yO && this.setFocus(gy(yO, this.getTargets().targets, OO))
        }
        step(OO) {
          const yO = this.pointer;
          if (yO && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((OO, yO, EO) => {
            var kO;
            const LO = {
              key: "",
              rect: {
                left: OO.x,
                top: OO.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (kO = gy(LO, yO, EO)) && void 0 !== kO ? kO : wy(OO, yO)
          })(yO, this.getTargets().targets, OO));
          this.move(OO)
        }
        isNavButton(OO) {
          return !ey.some((yO => (0, QO.i)(yO) === OO)) && !(OO === (0, QO.i)("inventory") && OE())
        }
        handleNavigation(OO, yO) {
          const EO = (0, VO.i)().inventoryNavigation,
            kO = {
              x: 0,
              y: 0
            };
          let LO = null;
          for (const BO of gO.x) {
            const zO = this.isNavButton(BO) && OO.isHeld(BO);
            zO && (kO.x += Wy[BO].x, kO.y += Wy[BO].y), this.dpadTimers.get(BO).update(zO, yO) && "cursor" !== EO && (LO ??= BO)
          }
          const zO = this.stickGate.update(OO.leftStick, (0, VO.i)().moveDeadzone);
          if (LO && (this.step(LO), this.stickGate.lock()), "slot" !== EO) {
            const yO = ((OO, yO, EO, kO) => "hybrid" !== OO ? "cursor" === OO : !kO && (yO || EO))(EO, null !== this.pointer, zO, null !== LO);
            return yO && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(OO, "cursor" === EO ? kO : {
              x: 0,
              y: 0
            }))
          }
          const nO = (0, gO.i)(OO.leftStick, (0, VO.i)().moveDeadzone),
            dO = this.stickRepeat.update(zO ? (0, gO.$)(nO) : null, yO);
          dO && this.move(dO)
        }
        applyCategoryPlace() {
          const OO = this.placeAfterCategory;
          if (!OO) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const yO = wy(dy(OO.rect), this.getTargets().targets, (yO => yO.scrollGroup === OO.scrollGroup));
          this.setFocus(yO, !1)
        }
        applyFocusRequest() {
          const OO = (0, eO.s)();
          OO && (this.targets.invalidate(), this.setFocus((0, eO.e)(this.getTargets().targets, OO)))
        }
        handlePanels(OO) {
          var yO, EO, kO;
          const LO = OO.wasPressed((0, QO.i)("inventoryPanelPrevious")),
            zO = OO.wasPressed((0, QO.i)("inventoryPanelNext"));
          if (!LO && !zO) return;
          const {
            targets: nO
          } = this.getTargets(), dO = (BO = ((OO, yO) => {
            const EO = [];
            for (const LO of OO) LO.visible && !EO.includes(LO.panel) && EO.push(LO.panel);
            const kO = OO => {
              const kO = yO.indexOf(OO);
              return -1 === kO ? yO.length + EO.indexOf(OO) : kO
            };
            return EO.sort(((OO, yO) => kO(OO) - kO(yO)))
          })(nO, Zy), HO = null !== (yO = null === (EO = this.focusTarget) || void 0 === EO ? void 0 : EO.panel) && void 0 !== yO ? yO : null, hO = zO ? 1 : -1, 0 === BO.length ? null : BO[By(null === HO ? -1 : BO.indexOf(HO), BO.length, hO)]);
          var BO, HO, hO;
          if (null === dO) return;
          const VO = this.panelMemory.get(dO),
            tO = nO.filter((OO => OO.panel === dO)),
            gO = null !== (kO = tO.find((OO => OO.element === VO && OO.visible))) && void 0 !== kO ? kO : EE(tO, (0, eO.g)());
          this.setFocus(gO)
        }
        handlePaging(OO, yO) {
          const EO = (0, QO.i)("menuPageUp"),
            kO = (0, QO.i)("menuPageDown"),
            LO = this.pageUpTimer.update(OO.isHeld(EO), yO),
            zO = this.pageDownTimer.update(OO.isHeld(kO), yO);
          if (!LO && !zO) return;
          const nO = zO ? 1 : -1;
          if (!OO.wasPressed(zO ? kO : EO) && this.hasCategories) return;
          if ((OO => {
              const yO = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === yO.length) return !1;
              const EO = yO.findIndex((OO => OO.classList.contains("Selected"))),
                kO = yO[By(EO, yO.length, OO)];
              return (0, aO.n)(kO, (0, aO.z)(kO)), !0
            })(nO)) {
            var dO, BO;
            this.targets.invalidate();
            const OO = null !== (dO = null === (BO = this.focusTarget) || void 0 === BO ? void 0 : BO.scrollGroup) && void 0 !== dO ? dO : null,
              yO = this.readFocusRect();
            return void(this.placeAfterCategory = null !== OO && yO && !this.pointer ? {
              rect: yO,
              scrollGroup: OO
            } : null)
          }
          const {
            targets: HO
          } = this.getTargets(), hO = this.currentTarget(), VO = hO && Ty(hO) ? hO : HO.find((OO => Ty(OO) && OO.visible));
          if (!VO) return;
          const tO = ((OO, yO, EO, kO) => {
            if (null === OO.scrollGroup) return null;
            const LO = dy(OO.rect),
              zO = LO.x,
              nO = LO.y + ("Down" === EO ? kO : -kO);
            let dO = null,
              BO = 1 / 0;
            for (const HO of yO) {
              if (HO.scrollGroup !== OO.scrollGroup || HO.key === OO.key) continue;
              const yO = dy(HO.rect);
              if ("Down" === EO ? yO.y <= LO.y : yO.y >= LO.y) continue;
              const kO = Math.hypot(yO.x - zO, yO.y - nO);
              kO < BO && (dO = HO, BO = kO)
            }
            return dO
          })(VO, HO, nO > 0 ? "Down" : "Up", VO.scrollContainer.clientHeight);
          this.setFocus(null !== tO && void 0 !== tO ? tO : VO)
        }
        handleScroll(OO) {
          var yO, EO, kO, LO, zO, nO;
          if (!this.scroller.isScrolling(OO.rightStick)) return void this.scroller.reset();
          const {
            targets: dO
          } = this.getTargets(), BO = this.pointer, HO = !BO && this.focusTarget && Ty(this.focusTarget) ? this.focusTarget.scrollContainer : null, QO = BO && (null === (yO = dO.find((OO => OO.clip && Dy(OO.clip, BO)))) || void 0 === yO ? void 0 : yO.scrollContainer), hO = null !== (EO = null !== (kO = null !== (LO = this.scroller.current()) && void 0 !== LO ? LO : QO) && void 0 !== kO ? kO : HO) && void 0 !== EO ? EO : null === (zO = dO.find(Ty)) || void 0 === zO ? void 0 : zO.scrollContainer;
          if (!hO || !this.scroller.step(hO, OO.rightStick, OO.dtMs)) return;
          this.targets.scrolled(hO);
          const VO = BO || (null === (nO = this.focusTarget) || void 0 === nO ? void 0 : nO.scrollContainer) !== hO ? null : this.readFocusRect();
          if (!VO) return;
          const tO = iO(hO),
            gO = dy(VO);
          if (gO.y < tO.top || gO.y > tO.bottom) {
            const OO = this.focusTarget.scrollGroup,
              yO = wy(gO, this.getTargets().targets, (yO => yO.scrollGroup === OO));
            this.setFocus(yO, !1)
          }
        }
        focusContext(OO) {
          const {
            kind: yO,
            idx: EO
          } = this.focused ? jy(this.focused) : {
            kind: null,
            idx: null
          }, kO = this.focused ? py(this.focused) : null, LO = kO ? (0, Cy.b)(kO) : null;
          return {
            kind: yO,
            idx: EO,
            actionElement: kO,
            press: LO,
            hasPress: null !== LO,
            hasBack: !(null === LO || void 0 === LO || !LO.back),
            holding: OO.isHolding(),
            slotHasItem: null !== EO && OO.hasItemAt(EO)
          }
        }
        handleButtons(OO, yO, EO) {
          var kO, LO;
          if (!this.activePress || OO.isHeld(this.activePress.button) && (kO = this.activePress.target, LO = this.focused, null !== kO.recipe ? my(LO).recipe === kO.recipe : LO === kO.element) || this.releasePress(), this.scrollStickClick.update(OO.rightStick, yO), !this.handleHotbarPick(OO, EO)) {
            for (const [kO, LO] of Ay) {
              const zO = (0, QO.i)(LO);
              if (!OO.wasPressed(zO) || "openButton" === kO && !OE()) continue;
              if ("RS" === zO && !this.scrollStickClick.allowsClick(yO)) continue;
              const nO = this.focusContext(EO),
                dO = WO(kO, nO);
              dO && this.runIntent(dO, nO, zO, EO)
            }
            this.handleDrop(OO, yO, EO)
          }
        }
        handleHotbarPick(OO, yO) {
          const EO = this.hotbarPick;
          if (!EO) return !1;
          const kO = OO.wasPressed((0, QO.i)("inventoryPrimary")) || OO.wasPressed((0, QO.i)("inventoryHotbarSwap"));
          if (!kO && !OO.wasPressed((0, QO.i)("inventoryClose")) && !yO.isHolding()) return !(OO.wasPressed((0, QO.i)("inventory")) && OE());
          const LO = this.focusTarget;
          kO && "hotbar" === (null === LO || void 0 === LO ? void 0 : LO.panel) && null !== LO.idx && LO.idx !== EO.idx && (yO.swapWithHotbar(LO.idx, EO.idx), this.afterAction()), this.hotbarPick = null;
          const zO = EO.element.isConnected ? this.getTargets().byElement.get(EO.element) : void 0;
          return zO && this.setFocus(zO), !0
        }
        startHotbarPick(OO) {
          var yO;
          const {
            targets: EO,
            byElement: kO
          } = this.getTargets(), LO = document.querySelector(ry), zO = null !== (yO = LO && kO.get(LO)) && void 0 !== yO ? yO : EO.find((OO => "hotbar" === OO.panel));
          zO && this.focused && (this.hotbarPick = {
            idx: OO,
            element: this.focused
          }, this.setFocus(zO))
        }
        focusKey() {
          return this.focused ? Ey(this.focused) : null
        }
        handleDrop(OO, yO, EO) {
          const kO = (0, QO.i)("inventoryDrop");
          if (OO.wasPressed(kO)) {
            const OO = (LO = this.focusContext(EO)).holding ? {
              kind: "held"
            } : "slot" === LO.kind && LO.slotHasItem && null !== LO.idx ? {
              kind: "slot",
              idx: LO.idx
            } : null;
            return void(OO && (this.dropFrom(OO, !1, EO), this.dropLatch.press(OO, this.focusKey(), yO, bO.c[(0, VO.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var LO;
          const zO = this.dropLatch.update(OO.isHeld(kO), this.focusKey(), yO);
          zO && ((OO, yO, EO) => "held" === OO.kind ? yO : !yO && EO(OO.idx))(zO, EO.isHolding(), EO.hasItemAt) && (this.dropFrom(zO, !0, EO), this.afterAction())
        }
        dropFrom(OO, yO, EO) {
          "held" === OO.kind ? EO.dropHeld(yO, this.slotPoint()) : EO.dropSlot(OO.idx, yO)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (OO => {
            const yO = dy(OO);
            return {
              clientX: yO.x,
              clientY: yO.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(OO, yO, EO, kO) {
          const LO = yO.idx,
            zO = yO.actionElement;
          switch (zO && yE.has(OO) && (0, DO.s)(zO), OO) {
            case "slotPrimary":
              kO.primary(LO, this.slotPoint());
              break;
            case "slotSecondary":
              kO.secondary(LO, this.slotPoint());
              break;
            case "slotQuickMove":
              kO.quickMove(LO, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(LO);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(yO.press, "pressPrimary" === OO ? "primary" : "secondary", EO);
              break;
            case "click":
              (0, aO.n)(zO, (0, aO.z)(zO));
              break;
            case "openKeyboard":
              (0, aO.L)(zO) && (0, aO.K)(zO);
              break;
            case "pressBack":
              yO.press.back();
              break;
            case "cancel":
              kO.cancel();
              break;
            case "close":
              return this.releasePress(), void kO.close()
          }
          this.afterAction()
        }
        startPress(OO, yO, EO) {
          this.releasePress(), OO.press(yO) && (this.activePress = {
            handlers: OO,
            button: EO,
            target: my(this.focused)
          })
        }
        releasePress() {
          var OO, yO, EO;
          null === (OO = this.activePress) || void 0 === OO || null === (yO = (EO = OO.handlers).release) || void 0 === yO || yO.call(EO), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(OO) {
          ((OO, yO) => {
            var EO, kO, LO, zO, nO, dO;
            return OO.showing === yO.showing && OO.kind === yO.kind && OO.holding === yO.holding && OO.slotHasItem === yO.slotHasItem && (null === (EO = OO.pressHints) || void 0 === EO ? void 0 : EO.primary) === (null === (kO = yO.pressHints) || void 0 === kO ? void 0 : kO.primary) && (null === (LO = OO.pressHints) || void 0 === LO ? void 0 : LO.secondary) === (null === (zO = yO.pressHints) || void 0 === zO ? void 0 : zO.secondary) && (null === (nO = OO.pressHints) || void 0 === nO ? void 0 : nO.back) === (null === (dO = yO.pressHints) || void 0 === dO ? void 0 : dO.back) && OO.hasCategories === yO.hasCategories && OO.hasList === yO.hasList && OO.openButtonCloses === yO.openButtonCloses && OO.steppingSlots === yO.steppingSlots && OO.hotbarPicking === yO.hotbarPicking && OO.quickMoveToHotbar === yO.quickMoveToHotbar && OO.dropStackHold === yO.dropStackHold
          })(OO, this.state) || (this.state = OO, HO.l.Bh(qy.f, OO))
        }
      },
      zE = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var nE = EO(11564),
      dE = EO(399),
      BE = EO(1962),
      HE = EO(1235),
      QE = EO(1245),
      hE = EO(1238),
      VE = EO(2463),
      tE = EO(11572),
      gE = EO(4114),
      wE = EO(11033);
    const bE = "[data-pad-secondary]",
      DE = OO => OO instanceof HTMLElement && (0, SO.t)(OO) && !(0, SO.w)(OO),
      UE = OO => {
        const yO = OO.querySelector(bE);
        if (yO && DE(yO)) return yO;
        for (const LO of null !== (EO = null === (kO = OO.parentElement) || void 0 === kO ? void 0 : kO.children) && void 0 !== EO ? EO : []) {
          var EO, kO;
          if (LO !== OO && LO.matches(bE) && DE(LO)) return LO
        }
        return null
      },
      RE = (OO, yO, EO, kO) => Math.max(0, Math.max(OO, EO) - Math.min(yO, kO)),
      KE = (OO, yO, EO, kO) => Math.max(0, Math.min(yO, kO) - Math.max(OO, EO)),
      cE = (OO, yO, EO) => {
        const kO = (OO.left + OO.right) / 2,
          LO = (OO.top + OO.bottom) / 2,
          zO = (yO.left + yO.right) / 2,
          nO = (yO.top + yO.bottom) / 2;
        if ("Left" === EO || "Right" === EO) {
          const dO = "Right" === EO ? 1 : -1;
          return {
            forwardGap: "Right" === EO ? yO.left - OO.right : OO.left - yO.right,
            centreForward: (zO - kO) * dO,
            sidewaysGap: RE(OO.top, OO.bottom, yO.top, yO.bottom),
            sidewaysOverlap: KE(OO.top, OO.bottom, yO.top, yO.bottom),
            centreSideways: Math.abs(nO - LO),
            startSideways: Math.abs(yO.top - OO.top),
            fromSidewaysSize: OO.bottom - OO.top,
            toSidewaysSize: yO.bottom - yO.top,
            toLength: yO.right - yO.left
          }
        }
        const dO = "Down" === EO ? 1 : -1;
        return {
          forwardGap: "Down" === EO ? yO.top - OO.bottom : OO.top - yO.bottom,
          centreForward: (nO - LO) * dO,
          sidewaysGap: RE(OO.left, OO.right, yO.left, yO.right),
          sidewaysOverlap: KE(OO.left, OO.right, yO.left, yO.right),
          centreSideways: Math.abs(zO - kO),
          startSideways: Math.abs(yO.left - OO.left),
          fromSidewaysSize: OO.right - OO.left,
          toSidewaysSize: yO.right - yO.left,
          toLength: yO.bottom - yO.top
        }
      },
      FE = OO => OO.centreForward > .5 && OO.forwardGap >= -OO.toLength / 2,
      fE = OO => {
        const yO = OO.sidewaysOverlap > 0 ? 0 : 2 * OO.fromSidewaysSize,
          EO = OO.fromSidewaysSize > 1.5 * OO.toSidewaysSize ? OO.startSideways : OO.centreSideways;
        return Math.max(0, OO.forwardGap) + 3 * OO.sidewaysGap + yO + .1 * EO
      },
      GE = (OO, yO) => KE(OO.top, OO.bottom, yO.top, yO.bottom) > 0 || yO.bottom - yO.top > yO.right - yO.left,
      ZE = (OO, yO, EO, kO, LO, zO) => {
        const nO = LO ? JE(OO, yO, EO, LO) : new Set,
          dO = mE(OO, yO, EO, nO);
        return dO < 0 && nO.size > 0 && zO ? vE(OO, yO, EO, zO) : kO && dO >= 0 ? pE(OO, yO, EO, kO, dO, nO) : dO
      },
      vE = (OO, yO, EO, kO) => {
        const LO = new Set,
          zO = mE(OO, yO, "Up", LO) >= 0,
          nO = mE(OO, yO, "Down", LO) >= 0,
          dO = new Set;
        return yO.forEach(((yO, EO) => {
          const LO = yO.top + yO.bottom < OO.top + OO.bottom;
          kO[EO] && !(LO ? zO : nO) || dO.add(EO)
        })), mE(OO, yO, EO, dO)
      },
      JE = (OO, yO, EO, kO) => {
        const LO = new Set;
        return "Left" !== EO && "Right" !== EO || yO.forEach(((yO, EO) => {
          kO[EO] && KE(OO.top, OO.bottom, yO.top, yO.bottom) <= 0 && LO.add(EO)
        })), LO
      },
      pE = (OO, yO, EO, kO, LO, zO) => {
        const nO = cE(OO, yO[LO], EO).forwardGap;
        let dO = LO,
          BO = kO[LO],
          HO = 1 / 0;
        return yO.forEach(((yO, QO) => {
          const hO = kO[QO];
          if (zO.has(QO) || hO < BO || hO === BO && dO === LO) return;
          const VO = cE(OO, yO, EO);
          if (!FE(VO) || VO.forwardGap < 0 || VO.forwardGap >= nO) return;
          const tO = fE(VO);
          (hO > BO || tO < HO) && (dO = QO, BO = hO, HO = tO)
        })), dO
      },
      mE = (OO, yO, EO, kO) => {
        let LO = -1,
          zO = 1 / 0;
        if (yO.forEach(((yO, nO) => {
            const dO = ((OO, yO, EO) => {
              const kO = cE(OO, yO, EO);
              if (!FE(kO)) return null;
              const LO = Math.max(0, kO.forwardGap);
              return kO.sidewaysOverlap <= 0 && kO.sidewaysGap > 2 * (LO + 1) ? null : fE(kO)
            })(OO, yO, EO);
            null !== dO && dO < zO && !kO.has(nO) && (zO = dO, LO = nO)
          })), LO < 0) return -1;
        const nO = yO[LO],
          dO = cE(OO, nO, EO).forwardGap;
        let BO = dO,
          HO = LO;
        return yO.forEach(((yO, zO) => {
          if (zO === LO || kO.has(zO) || !((OO, yO, EO) => {
              const kO = "Left" === EO || "Right" === EO,
                LO = kO ? KE(OO.top, OO.bottom, yO.top, yO.bottom) : KE(OO.left, OO.right, yO.left, yO.right),
                zO = kO ? Math.min(OO.bottom - OO.top, yO.bottom - yO.top) : Math.min(OO.right - OO.left, yO.right - yO.left);
              return LO > 0 && LO >= zO / 2
            })(yO, nO, EO)) return;
          const QO = cE(OO, yO, EO);
          FE(QO) && QO.forwardGap + QO.toLength <= dO + 1 && QO.forwardGap < BO && (BO = QO.forwardGap, HO = zO)
        })), HO
      },
      jE = (OO, yO) => {
        let EO = -1,
          kO = 1 / 0;
        return yO.forEach(((yO, LO) => {
          const zO = Math.max(yO.left - OO.x, 0, OO.x - yO.right),
            nO = Math.max(yO.top - OO.y, 0, OO.y - yO.bottom),
            dO = Math.hypot(zO, nO);
          dO < kO && (kO = dO, EO = LO)
        })), EO
      },
      sE = (OO, yO) => {
        const EO = Math.min(OO.bottom - OO.top, yO.bottom - yO.top) / 2;
        return Math.abs(OO.top - yO.top) > EO ? OO.top - yO.top : OO.left - yO.left
      },
      oE = OO => {
        let yO = -1;
        for (let EO = 0; EO < OO.length; EO++)(yO < 0 || sE(OO[EO], OO[yO]) < 0) && (yO = EO);
        return yO
      };
    var iE = EO(2090),
      lE = EO(11577),
      TE = EO(11582);
    const uE = OO => {
        if ("death" !== OO || "inGame" !== BO.e.get("gameState") || "off" === (0, VO.i)().quickChat || null === (0, iE.b)()) return !1;
        const yO = (0, QO.i)("chat");
        return yO !== (0, QO.i)("menuConfirm") && yO !== (0, QO.i)("menuBack")
      },
      qE = new lE.d;
    var xE = EO(6169);
    const NE = (OO, yO, EO, kO, LO) => {
      var zO, nO;
      const dO = null !== (zO = null === (nO = XE(yO)) || void 0 === nO ? void 0 : nO.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== zO ? zO : null,
        BO = OO && dO ? new Set(OO.getEnabledCandidates(yO)) : null;
      kO === dE.m.SETTINGS && (0, QE.d)((0, QE.u)(HE.c.stack())) ? HE.c.openPage(kO) : (0, BE.Q)(EO, kO, LO), OO && BO && dO && aE(OO, yO, BO, dO.closest("[data-pad-tabs]"))
    };
    var IE = EO(11585),
      YE = EO(11590);
    const XE = OO => {
        let yO = null;
        for (const EO of OO.querySelectorAll("[data-pad-tabs]"))(0, SO.t)(EO) && (!yO || Number(EO.dataset.padTabs) < Number(yO.dataset.padTabs)) && (yO = EO);
        return yO
      },
      aE = (OO, yO, EO, kO) => {
        OO.focusWhenFound((() => {
          const LO = OO.pickInitial(yO);
          if (LO && !EO.has(LO) && (null === kO || void 0 === kO || !kO.contains(LO))) return LO;
          const zO = ((OO, yO) => {
              const EO = yO => OO.getEnabledCandidates(yO).filter((OO => !OO.closest("[data-pad-tabs]")));
              for (const kO of (0, SO.k)(yO)) {
                const OO = EO(kO);
                if (OO.length > 0) return OO
              }
              return EO(yO)
            })(OO, yO).filter((OO => !EO.has(OO))),
            nO = oE(zO.map((OO => OO.getBoundingClientRect())));
          return nO >= 0 ? zO[nO] : null
        }), 3e3)
      },
      CE = (OO, yO, EO, kO) => {
        var LO;
        const zO = ((OO, yO) => {
          if (0 === OO.length) return null;
          const EO = OO.findIndex((OO => "true" === OO.dataset.padSelected));
          return EO < 0 ? yO > 0 ? OO[0] : OO[OO.length - 1] : OO[(EO + yO + OO.length) % OO.length]
        })([...EO.querySelectorAll("[data-pad-tab]")].filter((OO => (0, SO.t)(OO) && !(0, SO.w)(OO))), kO);
        if (!zO) return;
        const nO = null !== (LO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== LO ? LO : null,
          dO = !(null === nO || void 0 === nO || !nO.isConnected) && EO.contains(nO),
          BO = OO && !dO ? new Set(OO.getEnabledCandidates(yO)) : null;
        (0, aO.b)(zO), OO && (BO ? aE(OO, yO, BO, EO) : OO.setFocus(zO, {
          byUser: !0
        }))
      },
      PE = OO => {
        var yO;
        const EO = iO(null !== (yO = JO(OO, "x")) && void 0 !== yO ? yO : OO),
          kO = (0, SO.h)(OO).filter((OO => !(0, SO.w)(OO))),
          LO = kO.filter((OO => lO(OO.getBoundingClientRect(), EO)));
        return (LO.length > 0 ? LO : kO).sort(((OO, yO) => sE(OO.getBoundingClientRect(), yO.getBoundingClientRect())))
      },
      rE = (OO, yO, EO) => {
        const kO = [...yO.querySelectorAll("[data-pad-row]")].filter(SO.t),
          LO = OO.getFocused(),
          zO = LO ? kO.findIndex((OO => OO.contains(LO))) : -1;
        let nO = 0,
          dO = EO > 0 ? 0 : kO.length - 1;
        if (zO >= 0 && LO) nO = Math.max(0, PE(kO[zO]).indexOf(LO)), dO = zO + EO;
        else if (LO) {
          const OO = LO.getBoundingClientRect(),
            yO = kO.map((yO => {
              const kO = yO.getBoundingClientRect();
              return EO > 0 ? kO.top >= OO.top : kO.bottom <= OO.bottom
            }));
          dO = EO > 0 ? yO.indexOf(!0) : yO.lastIndexOf(!0)
        }
        for (let BO = dO; BO >= 0 && BO < kO.length; BO += EO) {
          const yO = PE(kO[BO]);
          if (yO.length > 0) return void OO.setFocus(yO[Math.min(nO, yO.length - 1)], {
            byUser: !0
          })
        }
      },
      WE = (OO, yO, EO) => {
        var kO, LO;
        const zO = null !== (kO = null === OO || void 0 === OO ? void 0 : OO.getFocused()) && void 0 !== kO ? kO : null,
          nO = null !== zO && void 0 !== zO && zO.closest("[data-pad-row]") ? "x" : "y",
          dO = null !== (LO = zO ? JO(zO, nO, yO) : null) && void 0 !== LO ? LO : mO(yO, nO);
        if (!dO) return;
        const BO = zO ? (0, aO.z)(zO) : null;
        if (oO(dO, nO, EO * ("y" === nO ? dO.clientHeight : dO.clientWidth) * .85), !OO || !BO) return;
        const HO = iO(dO),
          QO = OO.getEnabledCandidates(yO).filter((OO => dO.contains(OO) && lO(OO.getBoundingClientRect(), HO))),
          hO = jE(BO, QO.map((OO => OO.getBoundingClientRect())));
        hO >= 0 && OO.setFocus(QO[hO], {
          scroll: !1,
          byUser: !0
        })
      };
    let AE = null;
    const eE = (OO, yO) => {
        var EO, kO;
        const LO = yO.querySelector("[data-pad-friends-column]"),
          zO = OO.getFocused();
        if (!LO || !zO || !LO.contains(zO)) return !1;
        const nO = OO.getEnabledCandidates(yO).filter((OO => !LO.contains(OO))),
          dO = jE((0, aO.z)(zO), nO.map((OO => OO.getBoundingClientRect()))),
          BO = null === (EO = AE) || void 0 === EO ? void 0 : EO.deref();
        return OO.setFocus(null !== BO && void 0 !== BO && BO.isConnected ? BO : null !== (kO = nO[dO]) && void 0 !== kO ? kO : null, {
          byUser: !0
        }), !0
      },
      SE = OO => {
        const yO = (0, QO.i)(OO);
        return (0, gO.D)(yO) || wE.t.some((OO => (0, QO.i)(OO) === yO)) ? null : yO
      },
      ME = (OO, yO) => {
        const EO = SE(yO);
        return null !== EO && OO.wasPressed(EO)
      },
      Ok = () => ((0, nE.d)(), (0, YE.c)("padMenuShortcut")),
      yk = () => "inGame" === BO.e.get("gameState") && (0, tE.e)({
        lobbyLeaderboardInfo: VE.e.get("lobbyLeaderboardInfo"),
        lobbyManage: VE.e.get("lobbyManage")
      }),
      Ek = OO => null !== OO.closest(".Dropdown-root") || null !== OO.querySelector(".Dropdown-root.is-open"),
      kk = OO => null !== (0, IE.c)() && "popup" !== OO.layer.kind && !XE(OO.root) && !Ek(OO.root),
      Lk = (0, wO.c)(gO.U),
      zk = (0, wO.c)(gO.U),
      nk = (OO, yO, EO) => {
        if (((OO, yO) => {
            const EO = (0, QO.i)("chat");
            return uE(yO) && OO.isHeld(EO) ? "hold" === qE.update(OO.wasPressed(EO), OO.isHeld(EO), performance.now(), bO.c[(0, VO.i)().tapHoldTime].wheelMs) && (hO.e.consumeButton(EO), HO.l.Bh(TE.k), !0) : (qE.release(), !1)
          })(yO, EO.layer.kind)) return !0;
        const kO = EO.root;
        for (const [nO, dO] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (yO.wasPressed((0, QO.i)(nO))) {
            const yO = Ek(kO) ? null : XE(kO);
            if (yO) CE(OO, kO, yO, dO);
            else if (kk(EO)) {
              var LO;
              const yO = OO ? new Set(OO.getEnabledCandidates(kO)) : null;
              null !== (LO = (0, IE.c)()) && void 0 !== LO && LO(dO) && OO && yO && aE(OO, kO, yO, null)
            } else OO && rE(OO, kO, dO);
            return !0
          } for (const [nO, dO, BO] of [
            ["menuPageUp", -1, Lk],
            ["menuPageDown", 1, zk]
          ]) {
          const EO = (0, QO.i)(nO);
          if (yO.wasPressed(EO) && BO.reset(), BO.update(yO.isHeld(EO), performance.now())) return WE(OO, kO, dO), !0
        }
        const zO = "popup" === EO.layer.kind;
        if (ME(yO, "pause")) return zO || (0, BE.s)() && "menu" !== EO.layer.kind || (hE.b ? (0, xE.j)(Ok()) : ((OO, yO, EO) => {
          NE(OO, yO, EO, (0, BE.s)() ? dE.m.SETTINGS : (0, xE.b)(), !0)
        })(OO, kO, Ok())), !0;
        if (ME(yO, "leaderboard")) {
          if ("home" === EO.layer.kind)(OO => {
            const yO = [...OO.querySelectorAll("[data-pad-notifications]")].find(SO.t);
            yO && (0, aO.b)(yO)
          })(kO);
          else if (zO || hE.b) {
            if (!zO) {
              const yO = yk(),
                EO = yO ? (0, gE.q)() : null,
                LO = OO && yO && null === EO && (0, QE.m)(HE.c.stack()) ? new Set(OO.getEnabledCandidates(kO)) : null;
              (0, BE.T)(Ok(), yO, EO), OO && LO && aE(OO, kO, LO, null)
            }
          } else((OO, yO, EO) => {
            NE(OO, yO, EO, dE.m.LOBBY_LEADERBOARD, "inGame" === BO.e.get("gameState"))
          })(OO, kO, Ok());
          return !0
        }
        return !1
      },
      dk = (OO, yO, EO) => {
        if (nk(OO, yO, EO)) return !0;
        const kO = "home" === EO.layer.kind;
        if (yO.wasPressed((0, QO.i)("menuSecondary"))) {
          const yO = OO.getFocused(),
            LO = yO ? UE(yO) : null;
          if (LO) return (0, aO.b)(LO), !0;
          if (kO) {
            const yO = EO.root.querySelector("[data-pad-search] input");
            return yO && (0, SO.v)(yO, EO.root) ? (OO.setFocus(yO, {
              byUser: !0
            }), (0, aO.b)(yO)) : BO.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!kO || !ME(yO, "inventory")) && (((OO, yO) => {
          var EO, kO;
          const LO = yO.querySelector("[data-pad-friends-column]");
          if (!LO || !(0, SO.t)(LO)) return void(0, BE.Q)((0, YE.c)("padMenuShortcut"), dE.m.SOCIAL);
          if (eE(OO, yO)) return;
          const zO = null !== (EO = null === (kO = LO.querySelector("[data-pad-friends-start]")) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : -1 / 0,
            nO = OO.getEnabledCandidates(LO),
            dO = nO.filter((OO => OO.getBoundingClientRect().top >= zO)),
            BO = dO.length > 0 ? dO : nO,
            HO = oE(BO.map((OO => OO.getBoundingClientRect())));
          OO.setFocus(HO >= 0 ? BO[HO] : null, {
            byUser: !0
          })
        })(OO, EO.root), !0)
      },
      Bk = OO => {
        var yO, EO, kO;
        const LO = (0, aO.B)(OO);
        if (null !== LO) return LO;
        const zO = (null !== (yO = null !== (EO = null !== (kO = OO.getAttribute("aria-label")) && void 0 !== kO ? kO : OO.getAttribute("title")) && void 0 !== EO ? EO : OO.textContent) && void 0 !== yO ? yO : "").replace(/\s+/g, " ").trim();
        return zO ? `${OO.tagName}:${zO.slice(0,100)}` : null
      };
    class Hk {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(OO) {
        const yO = this.history.indexOf(OO);
        if (yO >= 0) {
          for (const OO of this.history.splice(yO + 1)) this.remembered.delete(OO);
          return !0
        }
        return this.remembered.delete(OO), this.history.push(OO), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(OO) {
        this.remembered.delete(OO);
        const yO = this.history.indexOf(OO);
        yO >= 0 && this.history.splice(yO, 1)
      }
      remember(OO, yO, EO, kO) {
        const LO = Bk(yO),
          zO = (0, aO.B)(yO),
          nO = null !== zO && ((OO, yO) => {
            let EO = 0;
            for (const kO of OO.querySelectorAll("[data-pad-key], [href]"))
              if ((kO.getAttribute("data-pad-key") === yO || kO.getAttribute("href") === yO) && (EO++, EO > 1)) return !0;
            return !1
          })(EO, zO) ? Math.max(0, this.twins(kO(), zO).indexOf(yO)) : 0;
        this.remembered.set(OO, {
          element: new WeakRef(yO),
          identity: LO,
          ordinal: nO
        })
      }
      has(OO) {
        return this.remembered.has(OO)
      }
      recall(OO, yO) {
        var EO, kO;
        const LO = this.remembered.get(OO);
        if (!LO) return null;
        const zO = LO.element.deref();
        if (zO && yO.includes(zO)) return zO;
        if (null === LO.identity) return null;
        const nO = this.twins(yO, LO.identity);
        return null !== (EO = null !== (kO = nO[LO.ordinal]) && void 0 !== kO ? kO : nO[0]) && void 0 !== EO ? EO : null
      }
      twins(OO, yO) {
        return OO.filter((OO => Bk(OO) === yO))
      }
    }
    var Qk = EO(11594);
    const hk = () => {
        var OO, yO;
        return null !== (OO = null === (yO = (0, Qk.g)()) || void 0 === yO ? void 0 : yO.root) && void 0 !== OO ? OO : null
      },
      Vk = OO => OO ? {
        ...OO,
        root: hk()
      } : null;
    let tk = null,
      gk = null,
      wk = (0, VO.i)().menuNavigation,
      bk = null;
    const Dk = new cO;
    let Uk = null;
    HO.l.subscribe(VO.g, (() => {
      const OO = (0, VO.i)().menuNavigation;
      OO !== wk && (wk = OO, tk = null, gk = null)
    }));
    const Rk = () => {
        var OO;
        return null !== (OO = tk) && void 0 !== OO ? OO : (0, VO.i)().menuNavigation
      },
      Kk = OO => {
        if (Gk()) {
          if (bk = Vk(OO), "hybrid" === Rk()) return Dk.lock(), void(gk = gk ? null : hk());
          tk = "focus" === Rk() ? "cursor" : "focus"
        }
      },
      ck = () => {
        const OO = bk;
        return bk = null, OO
      };
    let Fk = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const fk = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const EO = Fk.root === OO,
          kO = EO ? Fk.firstSeenMs : yO,
          LO = Fk.has || yO - kO > 1e3;
        return (!EO || !LO || yO - Fk.atMs > 250) && (Fk = {
          root: OO,
          firstSeenMs: kO,
          atMs: yO,
          has: (0, SO.o)(OO)
        }), Fk.has
      },
      Gk = () => {
        const OO = hk();
        return null !== OO && fk(OO)
      },
      Zk = () => {
        const OO = (0, Qk.g)();
        return gk && (null === OO || void 0 === OO ? void 0 : OO.root) !== gk && (gk = null), (OO => {
          let {
            mode: yO,
            hasLayer: EO,
            hasCandidates: kO,
            hybridCursorEngaged: LO
          } = OO;
          return EO ? "cursor" !== yO && kO() ? "hybrid" === yO && LO ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Rk(),
          hasLayer: null !== OO,
          hasCandidates: () => null !== OO && fk(OO.root),
          hybridCursorEngaged: null !== gk
        })
      },
      vk = () => "hybrid" === Rk() && Gk(),
      Jk = "pad-focused";
    var pk = EO(6513),
      mk = EO(9217);
    const jk = "[data-pad-destructive]",
      sk = `${jk}, [data-pad-back]`,
      ik = OO => ({
        rect: OO.getBoundingClientRect(),
        destructive: OO.matches(jk),
        closes: null !== OO.closest("[data-pad-close-button]"),
        unavailable: OO.matches("[data-pad-unavailable]")
      }),
      lk = OO => {
        let {
          destructive: yO,
          closes: EO,
          unavailable: kO
        } = OO;
        return yO ? EO ? 2 : 3 : kO ? 1 : 0
      },
      Tk = OO => {
        let yO = -1;
        for (let EO = 0; EO < OO.length; EO++) {
          if (yO < 0) {
            yO = EO;
            continue
          }
          const kO = OO[EO],
            LO = OO[yO];
          lk(kO) === lk(LO) ? sE(kO.rect, LO.rect) < 0 && (yO = EO) : lk(kO) < lk(LO) && (yO = EO)
        }
        return yO
      },
      uk = "[data-pad-tabs]",
      qk = "[data-pad-tab]",
      xk = (OO, yO) => {
        const EO = OO.querySelector(`${qk}[data-pad-selected='true']`);
        return EO && yO.includes(EO) ? EO : null
      },
      Nk = (OO, yO) => {
        let EO = yO;
        for (let kO = yO.parentElement; kO && !kO.contains(OO); kO = kO.parentElement) EO = kO;
        return EO
      };
    class Ik {
      constructor() {
        this.contentReturn = null
      }
      redirect(OO, yO, EO, kO) {
        var LO, zO;
        const nO = OO.closest(uk),
          dO = yO.closest(uk);
        var BO;
        if (dO && dO !== nO) return nO || (this.contentReturn = new WeakRef(OO)), null !== (BO = xk(dO, EO)) && void 0 !== BO ? BO : yO;
        if (!nO || dO) return yO;
        const HO = Nk(OO, yO),
          QO = null === (LO = this.contentReturn) || void 0 === LO ? void 0 : LO.deref();
        return QO && HO.contains(QO) && EO.includes(QO) ? QO : null !== (zO = this.pickRegionStart(HO, JO(yO, "y", kO), EO)) && void 0 !== zO ? zO : yO
      }
      findTabContent(OO, yO, EO) {
        const kO = OO.closest(uk);
        if (!kO || !OO.matches(qk) || kO.contains(yO)) return null;
        const LO = yO.closest(uk);
        if (LO && Number(LO.dataset.padTabs) <= Number(kO.dataset.padTabs)) return null;
        const zO = Nk(OO, yO);
        return EO.some((OO => zO.contains(OO) && !OO.closest(sk))) || !yO.closest(sk) ? zO : null
      }
      pickContentStart(OO, yO, EO) {
        return this.contentReturn = null, this.pickRegionStart(OO, JO(OO, "y", EO), yO)
      }
      pickReplacedContentStart(OO, yO, EO, kO) {
        if (!yO.contains(OO)) return null;
        const LO = Nk(yO, OO),
          zO = EO.filter((OO => yO.contains(OO) && !LO.contains(OO) && !OO.closest(sk)));
        return 0 === zO.length ? null : (this.contentReturn = null, this.pickRegionStart(yO, JO(zO[0], "y", kO), zO))
      }
      backToStrip(OO, yO, EO) {
        if (OO.closest(uk)) return null;
        const kO = XE(EO);
        for (const LO of EO.querySelectorAll(uk)) {
          if (Number(LO.dataset.padTabs) <= 1 || LO === kO) continue;
          const zO = xk(LO, yO),
            nO = zO ? Nk(OO, LO).parentElement : null;
          if (zO && nO && nO !== EO && EO.contains(nO)) return this.contentReturn = new WeakRef(OO), zO
        }
        return null
      }
      pickRegionStart(OO, yO, EO) {
        const kO = iO(yO),
          LO = OO => {
            const yO = EO.filter((yO => OO.contains(yO) && !yO.closest(uk) && lO(yO.getBoundingClientRect(), kO))),
              LO = Tk(yO.map(ik));
            return LO >= 0 ? yO[LO] : null
          };
        for (const zO of (0, SO.k)(OO)) {
          const OO = LO(zO);
          if (OO) return OO
        }
        for (const zO of OO.querySelectorAll(uk)) {
          const OO = xk(zO, EO);
          if (OO) return OO
        }
        return LO(OO)
      }
    }
    const Yk = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Xk = ".Dropdown-root.is-open > .Dropdown-menu",
      ak = "[data-pad-no-step-in]",
      Ck = "[data-pad-tabs]",
      Pk = "[data-pad-press-area]",
      rk = OO => {
        let yO = OO;
        for (let EO = 0; yO && EO <= 4; EO++, yO = yO.parentElement) {
          const EO = yO.querySelector(".CircleInfo");
          if (EO) return yO === OO || yO.querySelectorAll(SO.d).length <= 1 ? EO : null;
          if (yO !== OO && yO.querySelectorAll(SO.d).length > 1) return null
        }
        return null
      },
      Wk = (OO, yO, EO) => {
        (0, aO.q)(OO, yO, EO);
        const kO = null !== OO && void 0 !== OO && OO.isConnected ? rk(OO) : null,
          LO = rk(yO);
        kO !== LO && (0, aO.q)(kO, LO, LO ? (0, aO.z)(LO) : EO, {
          leaveBelow: OO,
          enterBelow: yO
        })
      },
      Ak = OO => OO.getBoundingClientRect(),
      ek = (OO, yO, EO) => {
        const kO = new Set(EO);
        for (let LO = OO; LO; LO = LO === yO ? null : LO.parentElement)
          if (kO.has(LO)) return LO;
        return null
      },
      Sk = (OO, yO) => !OO.root || OO.root === yO || yO.matches(Xk) && OO.root.contains(yO);
    const Mk = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Hk, this.tabStripNav = new Ik, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, wO.c)(gO.t), this.dpadRepeats = new Map(gO.x.map((OO => [OO, (0, wO.c)(gO.z)]))), this.stickRepeat = new gO.b((0, wO.c)(gO.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const OO = hO.e.register({
            name: "focus",
            isActive: () => (0, tO.i)() && "focus" === Zk(),
            onFrame: OO => {
              this.onFrame(OO)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: OO => (0, hO.h)(OO) || OO === (0, QO.i)("menuConfirm") && (0, aO.H)((0, tO.c)())
          }),
          yO = (0, Qk.h)((OO => {
            const yO = (0, Qk.m)(OO);
            null === OO.memoryKey && this.memory.forget(yO), yO === this.layerKey && (this.layerKey = null)
          }));
        let EO = -1 / 0;
        const kO = nO.g.onFrame((OO => {
            (0, tO.i)() || OO.timestampMs - EO < 100 || (EO = OO.timestampMs, (0, Qk.g)())
          })),
          LO = OO => {
            OO.isTrusted && OO.target instanceof Element && nO.g.getActivePad() && this.noteChosenStop(OO.target)
          };
        return document.addEventListener("click", LO, !0), () => {
          OO(), yO(), kO(), document.removeEventListener("click", LO, !0), this.deactivate()
        }
      }
      noteChosenStop(OO) {
        var yO, EO;
        const kO = (0, Qk.g)();
        if (!kO || !kO.root.contains(OO)) return;
        const LO = null !== (yO = null === (EO = OO.closest(".Dropdown-root")) || void 0 === EO ? void 0 : EO.querySelector(".Dropdown-control")) && void 0 !== yO ? yO : OO,
          zO = ek(LO, kO.root, this.getEnabledCandidates(kO.root));
        if (!zO) return;
        const nO = (0, Qk.m)(kO.layer);
        nO === this.layerKey && kO.root === this.layerRoot || this.beginLayer(kO, nO), this.wasActive ? this.setFocus(zO, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = zO, this.lastFocusedCentre = (0, aO.z)(zO), this.rememberFocus(zO), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
      deactivate() {
        var OO;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const OO of this.dpadRepeats.values()) OO.reset();
          this.stickRepeat.reset(), null !== (OO = this.focused) && void 0 !== OO && OO.isConnected && Wk(this.focused, null, (0, aO.z)(this.focused)), this.notify()
        }
      }
      setFocus(OO) {
        var yO;
        let {
          scroll: EO = !0,
          byUser: kO = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kO && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), OO === this.focused) return;
        const LO = null !== (yO = this.focused) && void 0 !== yO && yO.isConnected ? this.focused : null;
        if (this.focused = OO, OO) {
          EO && (OO.classList.add(Jk), OO.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), kO && ((OO, yO) => {
            const EO = yO.closest("[data-pad-friends-column]");
            EO && OO && !EO.contains(OO) && (AE = new WeakRef(OO))
          })(LO, OO);
          const yO = (0, aO.z)(OO);
          this.lastFocusedCentre = yO, this.movedInLayer && this.rememberFocus(OO), Wk(LO, OO, yO), "false" === OO.getAttribute("aria-pressed") && OO.closest("[data-pad-select-on-focus]") && (0, aO.b)(OO)
        } else LO && Wk(LO, null, (0, aO.z)(LO));
        this.notify()
      }
      rememberFocus(OO) {
        const yO = this.layerRoot;
        this.layerKey && yO && this.memory.remember(this.layerKey, OO, yO, (() => this.getEnabledCandidates(yO)))
      }
      noteCursorActivation(OO) {
        const yO = (0, Qk.g)();
        if (!yO || !yO.root.contains(OO)) return;
        const EO = this.getEnabledCandidates(yO.root),
          kO = new Set(EO);
        let LO = OO;
        for (; LO && !kO.has(LO);) LO = LO === yO.root ? null : LO.parentElement;
        if (!(LO instanceof HTMLElement)) return;
        const zO = (0, Qk.m)(yO.layer);
        this.memory.enter(zO), this.memory.remember(zO, LO, yO.root, (() => EO))
      }
      notePageEnteredByCursor(OO) {
        return this.memory.enter(OO)
      }
      recallStop(OO, yO) {
        return this.findRemembered(OO, yO)
      }
      focusWhenFound(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: OO,
          untilMs: performance.now() + yO,
          holdWhile: EO
        }
      }
      getEnabledCandidates(OO) {
        return (0, SO.h)(OO).filter((OO => !(0, SO.w)(OO)))
      }
      onFrame(OO) {
        var yO;
        const EO = (0, Qk.g)();
        if (!EO) return;
        const kO = null !== (yO = this.findOpenDropdown(EO)) && void 0 !== yO ? yO : EO,
          LO = performance.now(),
          zO = (0, Qk.m)(kO.layer);
        if (zO !== this.layerKey || kO.root !== this.layerRoot) {
          const yO = this.focused;
          if (null !== this.layerKey && kO.root === this.layerRoot && yO && (0, SO.v)(yO, kO.root)) this.continueLayer(zO, yO), this.wasActive || this.resume(kO.root, LO);
          else {
            const yO = !this.wasActive && !OO.wokeDevice,
              nO = "death" === this.layerKind || yO,
              dO = this.enterLayer(kO, zO);
            "popup" !== kO.layer.kind || kO !== EO || dO ? "menu" === kO.layer.kind && nO && "inGame" === BO.e.get("gameState") && !(0, nE.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = LO + pk.b) : (this.pressGuardExtends = yO, this.pressGuardUntilMs = LO + (yO ? pk.b : nO ? 500 : 250))
          }
        } else this.wasActive || this.resume(kO.root, LO);
        if (this.layerKind = kO.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), OO.wokeDevice && this.focusPointedStop(kO.root), this.validateFocus(kO, LO), LO < this.pressGuardUntilMs && this.pressGuardExtends && (OO.wasPressed((0, QO.i)("menuConfirm")) || OO.wasPressed((0, QO.i)("menuBack"))) && (this.pressGuardUntilMs = LO + pk.b), LO >= this.pressGuardUntilMs && this.handleButtons(OO, kO)) return;
        const nO = "hybrid" === Rk();
        if (nO && (OO => {
            const yO = hk();
            return yO !== Uk && (Uk = yO, Dk.lock()), Dk.update(OO, (0, VO.i)().moveDeadzone)
          })(OO.leftStick)) return dO = this.getHandoff(), bk = Vk(dO), gk = hk(), void hO.e.handOffHeldInput();
        var dO;
        this.handleDirections(OO, kO, LO, !nO), this.handleScroll(OO, kO)
      }
      findOpenDropdown(OO) {
        const yO = OO.root.querySelector(Xk);
        if (!yO || !(0, SO.t)(yO)) return null;
        let EO = this.dropdownLayers.get(yO);
        return EO || (this.dropdownLayerCounter++, EO = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: OO.layer.kind,
          getRoot: () => yO,
          close: () => {
            (0, aO.j)(yO)
          },
          memoryKey: null
        }, this.dropdownLayers.set(yO, EO)), {
          layer: EO,
          root: yO,
          order: OO.order
        }
      }
      focusPointedStop(OO) {
        const yO = (0, tO.c)(),
          EO = yO ? document.elementFromPoint(yO.x, yO.y) : null;
        if (!EO || !OO.contains(EO)) return;
        const kO = ek(EO, OO, this.getEnabledCandidates(OO));
        kO && this.setFocus(kO, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(OO, yO) {
        const EO = this.beginLayer(OO, yO),
          kO = ck();
        return kO && Sk(kO, OO.root) ? (this.takeOver(OO.root, kO, this.enteredLayerAtMs), EO) : (this.restoreLayerFocus(OO.root, EO), EO)
      }
      beginLayer(OO, yO) {
        return this.layerKey = yO, this.layerRoot = OO.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(yO)
      }
      restoreLayerFocus(OO, yO) {
        const EO = yO && this.layerKey ? this.findRemembered(OO, this.layerKey) : null;
        this.restoredFromMemory = null !== EO, this.setFocus(null !== EO && void 0 !== EO ? EO : this.pickInitial(OO, {
          waitForContent: !0
        }))
      }
      continueLayer(OO, yO) {
        this.layerKey = OO;
        const EO = this.memory.enter(OO);
        this.restoreOnFocusLoss = EO, this.movedInLayer && !EO && this.rememberFocus(yO)
      }
      resume(OO, yO) {
        var EO;
        const kO = ck();
        kO && Sk(kO, OO) ? this.takeOver(OO, kO, yO) : null !== (EO = this.focused) && void 0 !== EO && EO.isConnected && Wk(null, this.focused, (0, aO.z)(this.focused))
      }
      pickPreferred(OO) {
        var yO;
        return null !== (yO = this.layerKey ? this.findRemembered(OO, this.layerKey) : null) && void 0 !== yO ? yO : this.pickInitial(OO, {
          waitForContent: !0
        })
      }
      findRemembered(OO, yO) {
        return this.memory.has(yO) ? this.memory.recall(yO, this.getEnabledCandidates(OO)) : null
      }
      getHandoff() {
        var OO, yO, EO;
        const kO = null !== (OO = this.focused) && void 0 !== OO && OO.isConnected ? this.focused : null,
          LO = null !== (yO = this.layerRoot) && void 0 !== yO && yO.isConnected ? this.layerRoot : null;
        return {
          point: kO ? (0, aO.z)(kO) : null !== (EO = this.lastFocusedCentre) && void 0 !== EO ? EO : this.getLayerStartPoint(LO),
          element: kO,
          direction: null
        }
      }
      getLayerStartPoint(OO) {
        if (!OO) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const yO = this.pickInitial(OO, {
          includeDisabled: !0
        });
        return (0, aO.z)(null !== yO && void 0 !== yO ? yO : OO)
      }
      takeOver(OO, yO, EO) {
        const {
          element: kO,
          direction: LO,
          point: zO
        } = yO, nO = kO instanceof HTMLElement && (0, SO.v)(kO, OO) ? kO : null;
        if (!LO) {
          const yO = this.focused;
          return nO ? this.setFocus(nO, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(OO, zO), void(this.focused && this.focused === yO && this.focused.isConnected && Wk(null, this.focused, (0, aO.z)(this.focused)))
        }
        if (this.dpadRepeats.get(LO).update(!0, EO), nO) return this.setFocus(nO, {
          scroll: !1,
          byUser: !0
        }), void this.move(OO, LO, EO, !0);
        const dO = this.getEnabledCandidates(OO),
          BO = dO.map(Ak),
          HO = ZE(new DOMRect(zO.x, zO.y, 0, 0), BO, LO),
          QO = HO >= 0 ? HO : jE(zO, BO);
        this.setFocus(QO >= 0 ? dO[QO] : this.pickInitial(OO), {
          byUser: !0
        })
      }
      focusNearest(OO, yO) {
        const EO = this.getEnabledCandidates(OO),
          kO = jE(yO, EO.map(Ak));
        this.setFocus(kO >= 0 ? EO[kO] : this.pickInitial(OO), {
          byUser: !0
        })
      }
      pickDefault(OO) {
        let {
          includeDisabled: yO = !1,
          exclude: EO = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const kO = [...OO.querySelectorAll(Yk)].filter((kO => (null === EO || void 0 === EO || !EO.has(kO)) && (yO ? (0, SO.A)(kO, OO) : (0, SO.v)(kO, OO)))),
          LO = Tk(kO.map(ik));
        return LO >= 0 ? kO[LO] : null
      }
      pickNewAreaStart(OO, yO) {
        const EO = [...OO.querySelectorAll(Pk)].filter(SO.t);
        for (const kO of [...(0, SO.k)(OO), ...EO]) {
          if (yO.has(kO)) continue;
          const OO = this.getEnabledCandidates(kO),
            EO = Tk(OO.map(ik));
          if (EO >= 0) return OO[EO]
        }
        return null
      }
      pickInitial(OO) {
        let {
          includeDisabled: yO = !1,
          waitForContent: EO = !1,
          enteredAtMs: kO = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const LO = this.pickDefault(OO, {
          includeDisabled: yO
        });
        if (LO) return LO;
        const zO = OO => yO ? (0, SO.h)(OO) : this.getEnabledCandidates(OO);
        let nO = [];
        for (const VO of (0, SO.k)(OO))
          if (nO = zO(VO), nO.length > 0) break;
        if (0 === nO.length) {
          if (EO && performance.now() - kO < 1e4 && (0, SO.q)(OO)) return null;
          nO = zO(OO)
        }
        const dO = nO.map(Ak),
          BO = iO(null),
          HO = nO.filter(((OO, yO) => lO(dO[yO], BO))),
          QO = HO.length > 0 ? HO : nO,
          hO = Tk(QO.map(ik));
        return hO >= 0 ? QO[hO] : null
      }
      validateFocus(OO, yO) {
        if (this.pendingFocus) {
          var EO, kO;
          const LO = this.pendingFocus.find();
          if (LO && (0, SO.v)(LO, OO.root)) return this.pendingFocus = null, void this.setFocus(LO, {
            byUser: !0
          });
          yO > this.pendingFocus.untilMs && (null === (EO = (kO = this.pendingFocus).holdWhile) || void 0 === EO || !EO.call(kO)) && (this.pendingFocus = null)
        }
        const LO = this.focused,
          zO = !!LO && (0, SO.v)(LO, OO.root);
        if (!(!zO && LO && LO === this.lastActivated && yO - this.lastActivatedAtMs < 5e3 && OO.root.contains(LO) && (0, SO.t)(LO) && (0, SO.w)(LO))) {
          if (!zO && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = yO, void this.restoreLayerFocus(OO.root, !0);
          if ((!zO || !this.movedInLayer && !this.scrolledInLayer) && !(yO - this.lastRefocusCheckMs < (zO ? 200 : 50)))
            if (this.lastRefocusCheckMs = yO, zO) {
              const EO = yO - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(OO.root) : null,
                kO = null !== EO && void 0 !== EO ? EO : this.restoredFromMemory ? null : this.pickDefault(OO.root);
              kO && kO !== LO && this.setFocus(kO)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const yO = this.pendingFocus;
                return this.focusNearest(OO.root, this.lastFocusedCentre), void(this.pendingFocus = yO)
              }
              this.setFocus(this.pickPreferred(OO.root))
            }
        }
      }
      handleButtons(OO, yO) {
        if (OO.wasPressed((0, QO.i)("menuToggleCursor"))) return Kk(this.getHandoff()), !0;
        if (OO.wasPressed((0, QO.i)("menuBack"))) {
          const OO = (0, aO.j)(yO.root);
          return OO ? this.setFocus(OO, {
            byUser: !0
          }) : eE(this, yO.root) || ((0, aO.d)(yO.root) ? this.returnToOpener(yO.root) : this.backToStrip(yO.root) || (0, Qk.d)()), !0
        }
        const EO = (0, QO.i)("menuConfirm");
        var kO, LO;
        OO.wasPressed(EO) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (kO = null === (LO = this.focused) || void 0 === LO ? void 0 : LO.getAttribute("data-pad-repeat")) && void 0 !== kO ? kO : null, this.confirmRepeated = OO.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (OO.wasReleased(EO)) {
          const OO = this.confirmPressedOn;
          if (this.confirmPressedOn = null, OO && !this.confirmRepeated && OO === this.focused && OO.isConnected && !(0, SO.w)(OO)) {
            const EO = OO.matches("[data-pad-tab]") ? OO.closest(Ck) : null;
            EO ? this.enterTab(OO, EO, yO.root, performance.now()) : this.activate(OO)
          }
          return !0
        }
        return this.repeatConfirm(OO, EO), dk(this, OO, yO)
      }
      repeatConfirm(OO, yO) {
        const EO = this.confirmPressedOn;
        EO && null !== this.confirmRepeatKey && OO.isHeld(yO) && (EO === this.focused && EO.isConnected && !(0, SO.w)(EO) && EO.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? EO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(EO)) : this.confirmRepeatKey = null)
      }
      backToStrip(OO) {
        const yO = this.focused;
        if (!(0, VO.i)().menuBackToCategories) return !1;
        const EO = null !== yO && void 0 !== yO && yO.isConnected ? this.tabStripNav.backToStrip(yO, this.getEnabledCandidates(OO), OO) : null;
        return EO && this.setFocus(EO, {
          byUser: !0
        }), null !== EO
      }
      returnToOpener(OO) {
        const yO = this.lastActivatedKey;
        yO && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var EO;
          return null !== (EO = this.getEnabledCandidates(OO).find((OO => (0, aO.B)(OO) === yO))) && void 0 !== EO ? EO : null
        })))
      }
      activate(OO) {
        var yO;
        if ((0, mk.b)(OO) || (0, aO.E)(OO)) return;
        this.lastActivatedKey = null !== (yO = (0, aO.B)(OO)) && void 0 !== yO ? yO : this.lastActivatedKey, this.lastActivated = OO, this.lastActivatedAtMs = performance.now(), this.rememberFocus(OO);
        const EO = this.layerRoot;
        if (EO) {
          const yO = new Set(EO.querySelectorAll(Yk)),
            kO = new Set(EO.querySelectorAll(`[data-pad-initial-area], ${Pk}`)),
            LO = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var LO;
            return (0, SO.v)(OO, EO) ? null : null !== (LO = this.pickDefault(EO, {
              exclude: yO
            })) && void 0 !== LO ? LO : this.pickNewAreaStart(EO, kO)
          }), 5e3, (() => OO.isConnected && (0, SO.w)(OO) && performance.now() - LO < 6e4))
        }(0, aO.b)(OO), (0, aO.f)(OO)
      }
      handleDirections(OO, yO, EO, kO) {
        const LO = uE(yO.layer.kind) ? (0, QO.i)("chat") : null;
        for (const dO of gO.x) {
          this.dpadRepeats.get(dO).update(OO.isHeld(dO), EO) && (dO !== LO || OO.wasPressed(dO)) && this.move(yO.root, dO, EO, !0)
        }
        const zO = kO ? (0, gO.i)(OO.leftStick, (0, VO.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          nO = this.stickRepeat.update((0, gO.$)(zO), EO);
        if (nO && this.move(yO.root, nO, EO, !0), this.retryMove && EO >= this.retryMove.atMs) {
          const {
            direction: OO
          } = this.retryMove;
          this.retryMove = null, this.move(yO.root, OO, EO, !1)
        }
      }
      move(OO, yO, EO, kO) {
        var LO;
        let zO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (LO = this.tabOpenWait) || void 0 === LO ? void 0 : LO.wait) && yO === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const nO = this.focused;
        if (!nO || !nO.isConnected) {
          const yO = this.pickInitial(OO);
          return void(yO && this.setFocus(yO, {
            byUser: !0
          }))
        }
        const dO = "Left" === yO || "Right" === yO,
          BO = dO ? (0, mk.b)(nO) : null;
        if (BO) return void BO.adjust("Left" === yO ? -1 : 1);
        const HO = OO => null !== OO.closest("[data-pad-friends-column]"),
          QO = HO(nO),
          hO = Ak(nO),
          VO = dO || nO.closest(Ck) ? null : (OO => {
            const yO = new Map;
            return EO => {
              const kO = EO.closest(Ck);
              if (!kO) return !1;
              let LO = yO.get(kO);
              if (void 0 === LO) {
                const EO = Ak(kO);
                LO = GE(OO, EO) && (EO.right <= OO.left || EO.left >= OO.right), yO.set(kO, LO)
              }
              return LO
            }
          })(hO),
          tO = null !== nO.closest(ak),
          gO = this.getEnabledCandidates(OO).filter((OO => OO !== nO && (dO || HO(OO) === QO) && !(null !== VO && void 0 !== VO && VO(OO)) && (tO || !OO.closest(ak)))),
          wO = gO.map(Ak),
          bO = JO(nO, "y", OO),
          DO = iO(bO);
        if (!zO && !lO(hO, DO)) {
          const OO = gO.filter(((OO, yO) => lO(wO[yO], DO)));
          if (OO.length > 0) {
            const yO = {
              x: DO.left + DO.width / 2,
              y: DO.top + DO.height / 2
            };
            return void this.setFocus(OO[jE(yO, OO.map(Ak))], {
              byUser: !0
            })
          }
        }
        const UO = dO ? ((OO, yO, EO) => {
            const kO = Ak(OO),
              LO = OO.closest(Ck),
              zO = LO ? Ak(LO) : null;
            return yO.map(((yO, nO) => {
              const dO = EO[nO];
              if (dO.bottom > kO.top && dO.top < kO.bottom) return !0;
              const BO = yO.closest(Ck);
              if (LO && zO) return BO !== LO && (null !== BO || dO.bottom <= zO.top || dO.top >= zO.bottom);
              if (BO) return !GE(kO, Ak(BO));
              let HO = OO;
              for (let EO = OO.parentElement; EO && !EO.contains(yO); EO = EO.parentElement) HO = EO;
              const QO = Ak(HO);
              return dO.right > QO.left && dO.left < QO.right
            }))
          })(nO, gO, wO) : void 0,
          RO = dO && !nO.closest(Ck) ? (OO => OO.map((OO => !OO.closest(sk))))(gO) : void 0,
          KO = ((OO, yO) => {
            const EO = [];
            for (let LO = OO; LO; LO = LO.parentElement) EO.push(LO);
            const kO = new Map;
            return EO.forEach(((OO, yO) => {
              kO.set(OO, EO.length - 1 - yO)
            })), yO.map((OO => {
              for (let yO = OO; yO; yO = yO.parentElement) {
                const OO = kO.get(yO);
                if (void 0 !== OO) return OO
              }
              return -1
            }))
          })(nO, gO),
          cO = dO ? "x" : "y",
          FO = JO(nO, cO, OO);
        let fO = ZE(hO, wO, yO, KO, UO, RO);
        if (fO >= 0 && FO && !FO.contains(gO[fO])) {
          const OO = gO.flatMap(((OO, yO) => FO.contains(OO) ? [yO] : [])),
            EO = yO => yO && OO.map((OO => yO[OO])),
            kO = ZE(hO, OO.map((OO => wO[OO])), yO, OO.map((OO => KO[OO])), EO(UO), EO(RO));
          fO = kO >= 0 ? OO[kO] : fO
        }
        if (fO >= 0) return void this.moveTo(nO, gO[fO], gO, OO, yO, zO);
        if (!kO) return;
        const GO = "Right" === yO || "Down" === yO ? 1 : -1;
        if (FO && sO(FO, cO, GO)) {
          const OO = "y" === cO ? FO.clientHeight : FO.clientWidth;
          oO(FO, cO, GO * OO * .5), this.retryMove = {
            direction: yO,
            atMs: EO + 80
          }
        }
      }
      moveTo(OO, yO, EO, kO, LO, zO) {
        const nO = this.tabStripNav.findTabContent(OO, yO, EO);
        nO && "true" !== OO.dataset.padSelected ? this.openTab(OO, nO, kO, LO) : zO && !nO || this.setFocus(this.tabStripNav.redirect(OO, yO, EO, kO), {
          byUser: !0
        })
      }
      openTab(OO, yO, EO, kO) {
        const LO = yO.parentElement;
        (0, aO.b)(OO), this.focusWhenFound((() => "true" !== OO.dataset.padSelected ? null : yO.isConnected ? this.tabStripNav.pickContentStart(yO, this.getEnabledCandidates(EO), EO) : LO ? this.tabStripNav.pickReplacedContentStart(OO, LO, this.getEnabledCandidates(EO), EO) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: kO
        }
      }
      enterTab(OO, yO, EO, kO) {
        this.move(EO, (OO => {
          const yO = [...OO.querySelectorAll(qk)].filter((yO => yO.closest(uk) === OO));
          if (yO.length >= 2) {
            const OO = yO[0].getBoundingClientRect(),
              EO = yO[1].getBoundingClientRect();
            return Math.abs(EO.top - OO.top) > Math.abs(EO.left - OO.left) ? "Right" : "Down"
          }
          const EO = OO.getBoundingClientRect();
          return EO.height > EO.width ? "Right" : "Down"
        })(yO), kO, !1, !0), this.focused !== OO || this.pendingFocus || this.activate(OO)
      }
      handleScroll(OO, yO) {
        const EO = (0, gO.i)(OO.rightStick, .2);
        if (0 === EO.x && 0 === EO.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const kO = OO.dtMs / 1e3;
        for (const zO of ["x", "y"]) {
          var LO;
          const OO = EO[zO];
          if (0 === OO) continue;
          const nO = null !== (LO = JO(this.focused, zO, yO.root)) && void 0 !== LO ? LO : mO(yO.root, zO);
          if (!nO) continue;
          const dO = Math.sign(OO) * OO * OO * 1500 * kO + this.scrollRemainder[zO],
            BO = Math.trunc(dO);
          this.scrollRemainder[zO] = dO - BO, 0 !== BO && (oO(nO, zO, BO), this.scrolledInLayer = !0)
        }
      }
    };
    var OL = EO(11073);
    var yL = EO(11602),
      EL = EO(11605);
    const kL = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      LL = {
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
          ...kL,
          minIntervalMs: 1e3
        },
        preview: {
          ...kL,
          minIntervalMs: 0
        }
      };
    const zL = new class {
        constructor(OO) {
          this.deps = OO, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = OO => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", OO))
          }
        }
        play(OO, yO) {
          const EO = LL[OO];
          if (!this.deps.isVibrationOn() || EO.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const kO = this.lastPlayedMs[OO];
          if (void 0 !== kO && yO - kO < EO.minIntervalMs) return !1;
          const LO = this.deps.getActuator();
          if (!LO) return !1;
          this.lastPlayedMs[OO] = yO;
          const {
            duration: zO,
            strongMagnitude: nO,
            weakMagnitude: dO
          } = EO;
          try {
            LO.playEffect("dual-rumble", {
              duration: zO,
              strongMagnitude: nO,
              weakMagnitude: dO
            }).catch(this.logFailure)
          } catch (BO) {
            this.logFailure(BO)
          }
          return !0
        }
      }({
        getActuator: () => (OO => {
          const yO = null === OO || void 0 === OO ? void 0 : OO.vibrationActuator;
          return "function" === typeof(null === yO || void 0 === yO ? void 0 : yO.playEffect) ? yO : null
        })(nO.g.getActiveGamepad()),
        isVibrationOn: () => (0, VO.i)().vibration,
        isPadInUse: tO.i
      }),
      nL = OO => {
        zL.play(OO, performance.now())
      };
    var dL = EO(11075),
      BL = EO(5509),
      HL = EO(718),
      QL = EO(32),
      hL = EO(1136);
    class VL {
      constructor(OO) {
        this.deps = OO
      }
      check() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const yO = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!yO) return "skipped";
        const EO = OO ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === EO || this.deps.readReportedVisitId() === EO ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(EO), this.deps.Dh(yO, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const tL = "controllerUsageReportedVisit";
    var gL = EO(1631),
      wL = EO(2158),
      bL = EO(1759),
      DL = EO(1400);
    const UL = OO => ({
        translationKey: `controller:${OO}`
      }),
      RL = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: UL("padButtonView"),
        Menu: UL("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: UL("padButtonDpadUp"),
        Down: UL("padButtonDpadDown"),
        Left: UL("padButtonDpadLeft"),
        Right: UL("padButtonDpadRight"),
        Home: UL("padButtonHome"),
        LeftStick: UL("padButtonLeftStick"),
        RightStick: UL("padButtonRightStick")
      },
      KL = {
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
          View: UL("padButtonCreate"),
          Menu: UL("padButtonOptions")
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
      cL = (OO, yO) => {
        var EO;
        const kO = null !== (EO = KL[OO][yO]) && void 0 !== EO ? EO : RL[yO];
        return "string" === typeof kO ? kO : (0, LO.x)(DL.d.get().getCurrentLanguageCode(), kO.translationKey)
      },
      FL = OO => {
        let {
          glyph: yO,
          family: EO,
          className: kO
        } = OO;
        const LO = (0, tO.x)(),
          zO = null !== EO && void 0 !== EO ? EO : LO,
          nO = (0, dL.e)(zO, yO);
        return (0, xO.jsx)("span", {
          className: qO()("ControllerGlyph", kO),
          role: "img",
          "aria-label": cL(zO, yO),
          style: {
            "--pad-glyph-mask": `url(${nO})`,
            "--pad-glyph-aspect": (0, dL.b)(zO, yO)
          }
        })
      };
    var fL = EO(2391);
    const GL = OO => {
      let {
        action: yO
      } = OO;
      const {
        t: EO
      } = (0, LO.B)();
      switch (yO.kind) {
        case "reload":
          return (0, xO.jsx)("span", {
            children: EO("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, xO.jsx)(fL.b, {
            text: yO.description ? [{
              icon: yO.icon
            }, ` ${yO.description}`] : [{
              icon: yO.icon
            }]
          });
        case "touchButton":
          return (0, xO.jsx)(fL.b, {
            text: yO.label
          })
      }
    };
    var ZL = EO(11609);
    const vL = OO => {
      let {
        hold: yO
      } = OO;
      return (0, xO.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${yO.holdMs}ms`
        },
        children: (0, xO.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, yO.id)
    };
    var JL = EO(11632),
      pL = EO(11638),
      mL = EO(11647),
      jL = EO(11628);
    const sL = () => {
        const {
          gameState: OO
        } = (0, BO.r)(["gameState"]), yO = (0, tO.w)(), [kO, LO] = (0, TO.useState)(!1), [zO, nO] = (0, TO.useState)(!1);
        return (0, TO.useEffect)((() => {
          "inGame" === OO && LO(!0)
        }), [OO]), (0, TO.useEffect)((() => {
          if (!kO) return;
          let OO = null,
            yO = !1;
          return Promise.all([EO.e(97), EO.e(119), EO.e(329), EO.e(330), EO.e(118), EO.e(300), EO.e(156)]).then((() => EO(42785))).then((OO => OO.startWasmPadGameplay)).then((EO => {
            yO || (OO = EO())
          })).catch((OO => {
            console.error("Pad gameplay failed to load", OO), yO || nO(!0)
          })), () => {
            var EO;
            yO = !0, null === (EO = OO) || void 0 === EO || EO()
          }
        }), [kO]), (0, TO.useEffect)((() => {
          zO && yO && (nO(!1), gL.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((OO => {
            !0 === OO && (0, wL.reloadBloxd)()
          })))
        }), [zO, yO]), (0, xO.jsxs)(xO.Fragment, {
          children: [(0, xO.jsx)(oL, {}), (0, xO.jsx)(iL, {}), (0, xO.jsx)(lL, {})]
        })
      },
      oL = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, tO.w)(), {
          gameState: EO,
          isUiHidden: kO
        } = (0, BO.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: zO
        } = (0, VO.p)(), nO = (0, ZL.l)(), dO = (0, ZL.n)(), [HO, hO] = (0, TO.useState)(mL.c);
        return (0, bL.g)(jL.r, hO), !yO || zO || kO || "inGame" !== EO || !nO && !HO ? null : (0, xO.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [nO && (0, xO.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, xO.jsx)(FL, {
              glyph: (0, QO.i)("actionButton")
            }), (0, xO.jsx)(GL, {
              action: nO
            }), dO && (0, xO.jsx)("span", {
              className: "PadActionHintMore",
              children: OO("controller:gameplayActionWheelHint")
            })]
          }), HO && (0, xO.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, xO.jsx)(FL, {
              glyph: (0, QO.i)("pickBlock")
            }), (0, xO.jsx)("span", {
              children: OO("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      iL = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, tO.w)(), {
          gameState: EO,
          isUiHidden: kO
        } = (0, BO.r)(["gameState", "isUiHidden"]), [zO, nO] = (0, TO.useState)(JL.d);
        return (0, bL.g)(jL.p, nO), yO && !kO && "inGame" === EO && zO ? (0, xO.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, xO.jsx)("span", {
            children: OO("controller:gameplayDropStack")
          }), (0, xO.jsx)(vL, {
            hold: zO
          })]
        }) : null
      },
      lL = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, tO.w)(), {
          gameState: EO,
          isUiHidden: kO
        } = (0, BO.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: zO
        } = (0, VO.p)(), [nO, dO] = (0, TO.useState)(pL.c);
        return (0, bL.g)(jL.n, dO), yO && !kO && "inGame" === EO && nO ? (0, xO.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!zO && (0, xO.jsx)(FL, {
            glyph: (0, QO.i)("attack")
          }), (0, xO.jsx)("span", {
            children: OO("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var TL = EO(11655),
      uL = EO(4082),
      qL = EO(11055);
    const xL = OO => OO && !(0, TL.c)(VE.e.get("shopInfo")),
      NL = () => {
        const OO = "inGame" === (0, BO.r)(["gameState"]).gameState;
        return (0, uL.h)("shopInfo", (() => {
          (0, qL.i)(xL(OO))
        })), (0, TO.useEffect)((() => {
          (0, qL.i)(xL(OO))
        }), [OO]), null
      },
      IL = () => {
        const {
          t: OO
        } = (0, LO.B)(), {
          hideButtonHints: yO
        } = (0, VO.p)();
        (0, tO.x)();
        const EO = (0, qy.j)();
        return (0, TO.useEffect)((() => (() => {
          const OO = hO.e.register({
              name: "inventory",
              isActive: LE.isActive,
              onFrame: LE.onFrame,
              onDeactivate: LE.onDeactivate,
              wakePressActs: LE.wakePressActs
            }),
            yO = OO => {
              LE.noteRealPointer(OO), LE.shouldBlockRealPointer(OO) && OO.stopPropagation()
            };
          for (const nO of zE) window.addEventListener(nO, yO, !0);
          const EO = (0, eO.j)((() => {
              "inventory" !== hO.e.getActiveConsumerName() && LE.forgetSurface()
            })),
            kO = OO => {
              const yO = OO.target;
              (0, tO.i)() && (0, rO.m)(yO) && yO.closest(cy) && (0, eO.i)() && (0, eO.o)(yO)
            };
          document.addEventListener("focusout", kO, !0);
          const {
            invalidate: LO,
            onScroll: zO
          } = LE.targets;
          return document.addEventListener("scroll", zO, !0), window.addEventListener("resize", LO), () => {
            OO(), EO();
            for (const OO of zE) window.removeEventListener(OO, yO, !0);
            document.removeEventListener("scroll", zO, !0), document.removeEventListener("focusout", kO, !0), window.removeEventListener("resize", LO), LE.targets.disconnect()
          }
        })()), []), (0, xO.jsxs)(xO.Fragment, {
          children: [(0, xO.jsx)(XO, {
            placer: LE.ring,
            className: "InventorySlotCursorRing"
          }), EO.showing && !yO && (0, xO.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: AO(EO).map((yO => {
              let {
                actions: kO,
                labelKey: LO
              } = yO;
              return (0, xO.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [kO.map((OO => (0, xO.jsx)(FL, {
                  glyph: (0, QO.i)(OO)
                }, OO))), (0, xO.jsx)("span", {
                  children: OO(`controller:${LO}`)
                }), "inventoryDrop" === LO && EO.dropStackHold && (0, xO.jsx)(vL, {
                  hold: EO.dropStackHold
                })]
              }, LO)
            }))
          })]
        })
      },
      YL = [{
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
      XL = OO => Array.from(OO).map((OO => ({
        type: "char",
        char: OO,
        width: 1
      }))),
      aL = function(OO) {
        return {
          type: "command",
          command: OO,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      CL = [aL("page", 2), aL("otherPage"), aL("caretLeft"), aL("space", 3), aL("caretRight"), aL("close", 1.5), aL("submit", 1.5)],
      PL = [aL("page", 2), aL("otherPage"), aL("caretLeft"), aL("space", 2), aL("caretRight"), aL("newline"), aL("close", 1.5), aL("submit", 1.5)],
      rL = [
        [...XL("1234567890"), aL("backspace")], XL("qwertyuiop/"), XL("asdfghjkl'?"), [aL("shift", 2), ...XL("zxcvbnm,.")]
      ],
      WL = [
        [...XL("1234567890"), aL("backspace")], XL("!@#$%^&*()/"), XL('-_=+[]{};:"'), XL("~`|\\<>'\u20ac\xa3,.")
      ],
      AL = {
        letters: rL,
        accents: [
          [...XL("1234567890"), aL("backspace")], XL("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), XL("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [aL("shift", 2), ...XL("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: WL
      },
      eL = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      SL = (OO, yO) => "letters" === OO ? yO ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === OO ? "symbols" : "accents"
      },
      ML = function(OO, yO) {
        const EO = ((OO, yO) => [...AL[OO], yO ? PL : CL])(OO, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === yO) return EO;
        const kO = Math.min(2, Oz(EO[0]) / yO);
        return [Array.from({
          length: yO
        }, ((OO, yO) => ({
          type: "phrase",
          phraseIndex: yO,
          width: kO
        }))), ...EO]
      },
      Oz = OO => OO.reduce(((OO, yO) => OO + yO.width), 0),
      yz = OO => Math.max(...OO.map(Oz)),
      Ez = (OO, yO) => {
        const EO = OO[yO.row];
        let kO = (yz(OO) - Oz(EO)) / 2;
        for (let LO = 0; LO < yO.col; LO++) kO += EO[LO].width;
        return kO + EO[yO.col].width / 2
      },
      kz = (OO, yO, EO) => {
        let kO = 0,
          LO = 1 / 0;
        for (let zO = 0; zO < OO[yO].length; zO++) {
          const nO = Math.abs(Ez(OO, {
            row: yO,
            col: zO
          }) - EO);
          nO < LO - 1e-9 && (kO = zO, LO = nO)
        }
        return kO
      },
      Lz = (OO, yO) => {
        const EO = Math.max(0, Math.min(OO.length - 1, yO.row));
        return {
          row: EO,
          col: Math.max(0, Math.min(OO[EO].length - 1, yO.col))
        }
      },
      zz = (OO, yO, EO) => "once" === OO && yO - EO <= 400 ? "caps" : "off" === OO ? "once" : "off",
      nz = (OO, yO) => "once" === OO && (OO => OO.toLowerCase() !== OO.toUpperCase())(yO) ? "off" : OO,
      dz = (OO, yO, EO) => {
        if ("symbols" === yO || "off" === EO) return OO;
        const kO = OO.toUpperCase();
        return 1 === kO.length ? kO : OO
      };
    var Bz = EO(11512),
      Hz = EO(11660);
    const Qz = {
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
      hz = ["nH", "nameTag"],
      Vz = OO => {
        const yO = OO.target instanceof HTMLTextAreaElement && !hz.includes(OO.kind);
        return ML(OO.page, "chat" === OO.kind ? Hz.c.length : 0, yO)
      },
      tz = OO => {
        const yO = OO.getBoundingClientRect(),
          EO = window.innerHeight,
          kO = yO.top + yO.height / 2 < EO / 2 ? "bottom" : "top",
          LO = "bottom" === kO ? EO - yO.bottom - 6 : yO.top - 6;
        return {
          placement: kO,
          maxHeightPx: Math.min(.46 * EO, Math.max(.3 * EO, LO))
        }
      },
      gz = OO => {
        (0, iE.g)(OO) ? (0, iE.b)().close(): (Mk.noteChosenStop(OO), OO.blur())
      };
    class wz {
      constructor(OO) {
        this.host = OO, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(OO, yO) {
        this.phraseTexts = OO, this.phrasesFill = yO
      }
      pressKey(OO) {
        const yO = this.host.getState(),
          EO = Vz(yO),
          kO = EO[OO.row][OO.col];
        this.host.setState({
          ...yO,
          focus: OO,
          preferredX: Ez(EO, OO)
        }), "char" === kO.type ? this.typeChar(kO.char) : "command" === kO.type ? this.runCommand(kO.command) : this.sendPhrase(kO.phraseIndex)
      }
      runCommand(OO) {
        const yO = this.host.getState();
        switch (OO) {
          case "backspace":
            (0, rO.e)(yO.target);
            break;
          case "space":
            (0, rO.i)(yO.target, " ");
            break;
          case "newline":
            (0, rO.i)(yO.target, "\n");
            break;
          case "caretLeft":
            (0, rO.o)(yO.target, -1);
            break;
          case "caretRight":
            (0, rO.o)(yO.target, 1);
            break;
          case "shift": {
            const OO = performance.now();
            this.host.setState({
              ...yO,
              shift: zz(yO.shift, OO, this.lastShiftPressMs)
            }), this.lastShiftPressMs = OO;
            break
          }
          case "page":
          case "otherPage": {
            const EO = SL(yO.page, yO.accentsFirst)[OO];
            this.host.setState({
              ...yO,
              page: EO,
              focus: Lz(Vz({
                ...yO,
                page: EO
              }), yO.focus)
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
            (0, iE.g)(yO.target) && (0, iE.b)().selectNextChannel()
        }
      }
      submit() {
        var OO, yO;
        const {
          target: EO
        } = this.host.getState();
        this.host.hide(), (0, iE.g)(EO) ? (0, iE.b)().submit() : (Mk.noteChosenStop(EO), null === (OO = (yO = (0, iE.d)(EO)).submit) || void 0 === OO || OO.call(yO), document.activeElement === EO && EO.blur())
      }
      close() {
        const {
          target: OO
        } = this.host.getState();
        this.host.hide(), gz(OO)
      }
      typeChar(OO) {
        const {
          target: yO,
          page: EO,
          shift: kO
        } = this.host.getState();
        (0, rO.i)(yO, dz(OO, EO, kO)), this.host.setState({
          ...this.host.getState(),
          shift: nz(kO, OO)
        })
      }
      sendPhrase(OO) {
        if (this.phrasesFill) {
          const {
            target: yO
          } = this.host.getState(), EO = this.phraseTexts[OO];
          EO && (yO.setSelectionRange(0, yO.value.length), (0, rO.i)(yO, EO))
        } else Hz.f.claim(performance.now()) && (this.host.hide(), (0, iE.b)().sendLine(this.phraseTexts[OO]))
      }
    }
    var bz = EO(11537);
    const Dz = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Uz = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Rz {
      constructor(OO, yO) {
        this.host = OO, this.editor = yO, this.lastDirection = null, this.navRepeat = new gO.b((0, wO.c)(Dz)), this.commandRepeats = new Map(YL.filter((OO => {
          let {
            repeats: yO
          } = OO;
          return yO
        })).map((OO => {
          let {
            command: yO
          } = OO;
          return [yO, (0, wO.c)(Uz)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const OO of this.commandRepeats.values()) OO.reset()
      }
      onVisibleFrame(OO) {
        const yO = performance.now();
        for (const {
            command: LO,
            action: zO
          }
          of YL) {
          const EO = (0, QO.i)(zO),
            kO = this.commandRepeats.get(LO);
          if ((kO ? kO.update(OO.isHeld(EO), yO) : OO.wasPressed(EO)) && (this.editor.runCommand(LO), !this.host.getState().visible)) return
        }
        if (OO.wasPressed((0, QO.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const EO = this.readNavDirection(OO);
        this.lastDirection = EO;
        const kO = this.navRepeat.update(EO, yO);
        kO && this.navigate(kO)
      }
      onHiddenFrame(OO, yO) {
        var EO;
        if (OO.wasPressed((0, QO.i)("keyboardClose"))) return void gz(yO);
        const kO = (0, QO.i)("keyboardType");
        if (OO.wasPressed(kO)) return hO.e.consumeButton(kO), void this.host.open(yO);
        const LO = this.readNavDirection(OO),
          zO = null !== LO && LO !== this.lastDirection;
        if (this.lastDirection = LO, !zO || (0, iE.g)(yO)) return;
        const nO = (null === (EO = (0, Qk.g)()) || void 0 === EO ? void 0 : EO.root.contains(yO)) || null !== yO.closest(".EntireInventoryWrapper");
        gz(yO), nO && hO.e.handOffHeldInput()
      }
      navigate(OO) {
        const yO = this.host.getState();
        if ("Up" === OO && 0 === yO.focus.row && "chat" === yO.kind) return (0, iE.b)().stepHistory(), void this.host.setState({
          ...yO
        });
        const EO = ((OO, yO, EO, kO) => {
          if ("Left" === EO || "Right" === EO) {
            const kO = OO[yO.row].length,
              LO = (yO.col + ("Right" === EO ? 1 : -1) + kO) % kO,
              zO = {
                row: yO.row,
                col: LO
              };
            return {
              pos: zO,
              preferredX: Ez(OO, zO)
            }
          }
          const LO = (yO.row + ("Down" === EO ? 1 : -1) + OO.length) % OO.length;
          return {
            pos: {
              row: LO,
              col: kz(OO, LO, kO)
            },
            preferredX: kO
          }
        })(Vz(yO), yO.focus, OO, yO.preferredX);
        this.host.setState({
          ...yO,
          focus: EO.pos,
          preferredX: EO.preferredX
        })
      }
      readNavDirection(OO) {
        for (const yO of gO.x)
          if (OO.isHeld(yO)) return yO;
        return (0, gO.$)((0, gO.i)(OO.leftStick, (0, VO.i)().moveDeadzone))
      }
    }
    const Kz = ["Up", "Down", "Left", "Right"],
      cz = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Fz = new class {
      constructor() {
        this.state = Qz, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new wz(this), this.padInput = new Rz(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(OO) {
        const yO = OO.visible !== this.state.visible;
        this.state = OO;
        for (const EO of this.listeners) EO();
        yO && HO.l.Bh(bz.d, OO.visible)
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      install() {
        const OO = hO.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, rO.m)(document.activeElement),
            onFrame: OO => {
              this.onFrame(OO)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: OO => Kz.includes(OO) || !this.state.visible && OO === (0, QO.i)("keyboardType")
          }),
          yO = OO => {
            const yO = OO.target;
            (0, rO.m)(yO) && (yO === this.pendingChatInput || (0, tO.i)() ? this.open(yO) : this.state.visible && yO !== this.state.target && (this.ownedField = null, this.hide()))
          },
          EO = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          kO = OO => {
            OO.isTrusted && this.state.visible && (OO => !OO.repeat && !cz.has(OO.key) && !(0, Bz.d)(OO.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(OO.key))(OO) && this.hide()
          },
          LO = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...tz(this.state.target)
            })
          };
        document.addEventListener("focusin", yO, !0), document.addEventListener("focusout", EO, !0), window.addEventListener("keydown", kO, !0), window.addEventListener("resize", LO);
        const zO = HO.l.subscribe(jL.e, (() => {
            this.openChat()
          })),
          nO = HO.l.subscribe(bz.f, (OO => {
            this.openForField(OO)
          }));
        return () => {
          OO(), document.removeEventListener("focusin", yO, !0), document.removeEventListener("focusout", EO, !0), window.removeEventListener("keydown", kO, !0), window.removeEventListener("resize", LO), HO.l.unsubscribe(zO), HO.l.unsubscribe(nO), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const OO = (0, iE.b)();
        OO ? document.activeElement !== OO.input ? (this.clearPendingChat(), this.pendingChatInput = OO.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), OO.open()) : this.open(OO.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(OO) {
        (0, rO.m)(OO) ? (document.activeElement !== OO && OO.focus(), document.activeElement === OO && this.open(OO)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", OO)
      }
      open(OO) {
        var yO;
        if (this.clearPendingChat(), this.ownedField = OO, this.state.visible && this.state.target === OO) return;
        this.restoreInputMode(), (0, rO.p)(OO), this.savedInputMode = OO.getAttribute("inputmode"), OO.setAttribute("inputmode", "none");
        const EO = {
          ...Qz,
          visible: !0,
          target: OO,
          kind: (0, iE.g)(OO) ? "chat" : null !== (yO = (0, iE.d)(OO).kind) && void 0 !== yO ? yO : null,
          accentsFirst: (kO = DL.d.get().getCurrentLanguageCode(), eL.has(kO)),
          ...tz(OO)
        };
        var kO;
        const LO = Vz(EO),
          zO = ((OO, yO) => {
            for (let EO = 0; EO < OO.length; EO++) {
              const kO = OO[EO].findIndex((OO => "char" === OO.type && OO.char === yO));
              if (-1 !== kO) return {
                row: EO,
                col: kO
              }
            }
            return null
          })(LO, "q");
        this.padInput.reset(), this.setState({
          ...EO,
          focus: zO,
          preferredX: Ez(LO, zO)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Qz))
      }
      onFrame(OO) {
        if (this.releaseLostField()) return;
        const yO = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(OO) : (0, rO.m)(yO) && this.padInput.onHiddenFrame(OO, yO)
      }
      releaseLostField() {
        const OO = this.ownedField;
        return !(null === OO || OO.isConnected && document.activeElement === OO) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: OO
        } = this.state;
        OO && (null === this.savedInputMode ? OO.removeAttribute("inputmode") : OO.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var fz = EO(11669),
      Gz = EO(5228),
      Zz = EO(1431);
    const vz = new Map(YL.map((OO => {
        let {
          command: yO,
          action: EO
        } = OO;
        return [yO, EO]
      }))),
      Jz = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      pz = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        nH: "controller:keyboardTargetBookTitle"
      },
      mz = OO => {
        const yO = (() => {
          const [, OO] = (0, TO.useReducer)((OO => OO + 1), 0);
          return OO
        })();
        (0, TO.useEffect)((() => {
          if (!OO) return;
          const EO = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const LO of EO) OO.addEventListener(LO, yO);
          document.addEventListener("selectionchange", yO);
          const kO = new MutationObserver(yO);
          return kO.observe(OO, {
            attributeFilter: ["placeholder"]
          }), () => {
            kO.disconnect();
            for (const kO of EO) OO.removeEventListener(kO, yO);
            document.removeEventListener("selectionchange", yO)
          }
        }), [OO, yO])
      },
      jz = OO => {
        OO.preventDefault()
      },
      sz = OO => {
        "mouse" !== OO.pointerType && OO.preventDefault()
      },
      oz = () => {
        var OO;
        const {
          t: yO
        } = (0, LO.B)(), EO = (() => {
          const [OO, yO] = (0, TO.useState)(Fz.getState());
          return (0, TO.useEffect)((() => Fz.subscribe((() => {
            yO(Fz.getState())
          }))), []), OO
        })(), kO = (0, tO.w)(), zO = (0, TO.useRef)(null);
        (0, VO.p)(), (0, tO.x)(), (0, TO.useEffect)((() => {
          const OO = Fz.install(),
            yO = null;
          return () => {
            OO(), null === yO || void 0 === yO || yO()
          }
        }), []);
        const nO = (0, fz.u)(),
          dO = EO.visible && "chat" === EO.kind ? EO.target : null;
        mz(dO);
        const BO = null !== (OO = null === dO || void 0 === dO ? void 0 : dO.value) && void 0 !== OO ? OO : "",
          HO = (0, Hz.b)(BO, BO.startsWith("/") ? (0, Gz.d)() : [], Hz.c.length),
          hO = BO.startsWith("/"),
          gO = hO ? Hz.c.map(((OO, yO) => {
            var EO;
            return null !== (EO = HO[yO]) && void 0 !== EO ? EO : ""
          })) : nO;
        if ((0, TO.useEffect)((() => {
            Fz.editor.setPhraseRow(gO, hO)
          })), (0, TO.useEffect)((() => {
            const OO = zO.current;
            if (OO) return OO.addEventListener("touchstart", jz, {
              passive: !1
            }), () => {
              OO.removeEventListener("touchstart", jz)
            }
          }), [EO.visible]), !EO.visible) return null;
        const wO = Vz(EO),
          bO = yz(wO),
          DO = OO => "char" === OO.type ? dz(OO.char, EO.page, EO.shift) : "phrase" === OO.type ? gO[OO.phraseIndex] : (OO => {
            switch (OO) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === EO.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Jz[SL(EO.page, EO.accentsFirst)[OO]];
              case "space":
                return yO("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return yO("chat" === EO.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(OO.command),
          UO = OO => {
            Fz.editor.pressKey(OO)
          };
        return (0, xO.jsxs)(Zz.b, {
          level: 3,
          ref: zO,
          className: qO()(iE.j, "top" === EO.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: EO.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": wO.length,
            "--pad-keyboard-height": `${EO.maxHeightPx}px`
          },
          onPointerDown: sz,
          onMouseDown: jz,
          children: [(0, xO.jsx)(iz, {
            target: EO.target,
            label: EO.kind ? yO(pz[EO.kind]) : EO.target.placeholder || yO("controller:keyboardTargetText")
          }), (0, xO.jsx)("div", {
            className: "PadKeyboardRows",
            children: wO.map(((OO, yO) => (0, xO.jsx)("div", {
              className: qO()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === OO[0].type
              }),
              children: OO.map(((OO, LO) => {
                const zO = kO && EO.focus.row === yO && EO.focus.col === LO,
                  nO = "command" === OO.type ? vz.get(OO.command) : void 0;
                return (0, xO.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: OO.width / bO * 100 + "%"
                  },
                  children: (0, xO.jsxs)(Zz.b, {
                    level: 2,
                    className: qO()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: zO,
                      PadKeyboardKeyCommand: "command" === OO.type,
                      PadKeyboardKeyPhrase: "phrase" === OO.type,
                      PadKeyboardKeyActive: "command" === OO.type && "shift" === OO.command && "off" !== EO.shift,
                      PadKeyboardKeySubmit: "command" === OO.type && "submit" === OO.command
                    }),
                    role: "button",
                    onClick: () => {
                      UO({
                        row: yO,
                        col: LO
                      })
                    },
                    onTouchEnd: OO => {
                      var EO, kO;
                      OO.preventDefault(), EO = OO.changedTouches[0], kO = OO.currentTarget.getBoundingClientRect(), EO && EO.clientX >= kO.left && EO.clientX <= kO.right && EO.clientY >= kO.top && EO.clientY <= kO.bottom && UO({
                        row: yO,
                        col: LO
                      })
                    },
                    children: [(0, xO.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: DO(OO)
                    }), kO && nO && (0, xO.jsx)(FL, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, QO.i)(nO)
                    })]
                  })
                }, LO)
              }))
            }, yO)))
          })]
        })
      },
      iz = OO => {
        let {
          target: yO,
          label: EO
        } = OO;
        mz(yO);
        const kO = (0, TO.useRef)(null),
          LO = (0, TO.useRef)(null),
          zO = yO instanceof HTMLTextAreaElement;
        (0, TO.useLayoutEffect)((() => {
          const OO = kO.current,
            yO = LO.current;
          zO ? OO.scrollTop = yO.offsetTop - OO.clientHeight / 2 : OO.scrollLeft = yO.offsetLeft - OO.clientWidth / 2
        }));
        const {
          value: nO,
          start: dO,
          end: BO
        } = (0, rO.s)(yO), HO = "password" === yO.type ? "\u2022".repeat(nO.length) : nO;
        return (0, xO.jsxs)(Zz.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, xO.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: EO
          }), (0, xO.jsxs)("div", {
            ref: kO,
            className: qO()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: zO
            }),
            children: [(0, xO.jsx)("span", {
              children: HO.slice(0, dO)
            }), (0, xO.jsx)("span", {
              ref: LO,
              className: "PadKeyboardCaret"
            }), dO !== BO && (0, xO.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: HO.slice(dO, BO)
            }), (0, xO.jsx)("span", {
              children: HO.slice(BO)
            }), 0 === HO.length && yO.placeholder && yO.placeholder !== EO && (0, xO.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: yO.placeholder
            })]
          })]
        })
      };
    var lz = EO(1693),
      Tz = EO(5927);
    const uz = function() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return yO.map(QO.i)
      },
      qz = (OO, yO) => {
        const EO = SE(OO);
        return EO ? [{
          glyphs: [EO],
          labelKey: yO
        }] : []
      },
      xz = () => {
        const OO = HE.c.stack();
        if (hE.b) return qz("leaderboard", (0, QE.m)(OO) && yk() ? "controller:menusLobby" : "controller:menusClose");
        const yO = (0, QE.u)(OO);
        return (0, QE.d)(yO) ? qz("leaderboard", "controller:menusClose") : yO === dE.m.LOBBY_LEADERBOARD ? [] : qz("leaderboard", "controller:menusLobby")
      },
      Nz = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Iz = "--pad-hint-bar-clearance",
      Yz = "[data-pad-hint-bar-avoid]",
      Xz = OO => {
        const yO = [];
        for (const EO of OO)(0, SO.t)(EO) && yO.push(EO.getBoundingClientRect());
        return yO
      },
      az = OO => {
        if (!OO) return null;
        const yO = (0, Qk.g)(),
          EO = yO ? Xz(((OO, yO) => {
            const EO = OO.closest(Yz);
            return EO ? [EO] : ("popup" === yO ? document : OO).querySelectorAll(Yz)
          })(yO.root, yO.layer.kind)) : [],
          kO = !yO || yO.root.hasAttribute("data-pad-shows-hud");
        if (((0, Tz.h)(null === yO || void 0 === yO ? void 0 : yO.layer.kind, (0, Tz.j)()) || kO) && EO.push(...Xz(document.querySelectorAll(Nz.join(",")))), 0 === EO.length) return null;
        const {
          width: LO,
          height: zO
        } = OO.getBoundingClientRect(), nO = window.innerHeight - 8, dO = (0, Tz.o)(nO, {
          width: LO,
          height: zO
        }, window.innerWidth / 2, EO, 8);
        return dO === nO ? null : Math.round(window.innerHeight - dO)
      },
      Cz = OO => {
        const yO = document.documentElement.style,
          EO = OO ? `${Math.round(window.innerHeight-OO.getBoundingClientRect().top)}px` : "";
        yO.getPropertyValue(Iz) !== EO && (EO ? yO.setProperty(Iz, EO) : yO.removeProperty(Iz))
      },
      Pz = () => {
        const {
          t: OO
        } = (0, LO.B)(), {
          hideButtonHints: yO
        } = (0, VO.p)(), EO = (0, tO.w)(), [kO, zO] = (0, TO.useState)(!1), [nO, HO] = (0, TO.useState)([]), [wO, bO] = (0, TO.useState)(null), DO = (0, TO.useRef)(null), UO = (0, TO.useRef)(null);
        (0, bL.g)(bz.d, (OO => {
          zO(OO)
        })), (0, bL.g)(Tz.m, (() => {
          var OO;
          null === (OO = UO.current) || void 0 === OO || OO.call(UO)
        }));
        const RO = EO && !yO && !kO;
        return (0, TO.useEffect)((() => {
          if (!RO) return;
          let OO = null;
          const yO = () => {
            const yO = (() => {
                var OO;
                const yO = hO.e.getActiveConsumerName(),
                  EO = (0, Tz.g)();
                if (EO) {
                  const OO = (0, QO.i)(EO),
                    yO = "emoteWheel" === EO && "wheel" === (0, VO.i)().emoteButton || !(0, gO.H)(hO.e.getLastFrame().values, OO) ? {
                      glyphs: uz("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [OO],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, QO.w)(OO)],
                    labelKey: "controller:wheelChoose"
                  }, yO, {
                    glyphs: uz("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const kO = (0, Qk.g)();
                if (!kO || "focus" !== yO && "cursor" !== yO) return (0, Tz.c)(QO.i);
                const LO = [],
                  zO = {
                    glyphs: uz("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  nO = (0, aO.x)(kO.root),
                  dO = nO ? !(0, SO.w)(nO) : Boolean(kO.layer.close),
                  HO = !nO && kO.layer.closeLabelKey ? kO.layer.closeLabelKey : zO.labelKey,
                  tO = dO ? [{
                    ...zO,
                    labelKey: HO
                  }] : [],
                  wO = uE(kO.layer.kind) ? [{
                    glyphs: uz("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === yO) return LO.push({
                  glyphs: uz("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), LO.push({
                  glyphs: uz("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), LO.push(...tO), LO.push(...wO), LO.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Gk() && LO.push({
                  glyphs: uz("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), LO;
                const bO = Mk.getFocused();
                bO && (0, mk.b)(bO) ? LO.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : bO && (0, aO.E)(bO) ? LO.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : LO.push({
                  glyphs: uz("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const DO = bO ? null === (OO = UE(bO)) || void 0 === OO ? void 0 : OO.dataset.padSecondary : void 0;
                DO && LO.push({
                  glyphs: uz("menuSecondary"),
                  labelKey: DO
                }), LO.push(...null !== bO && void 0 !== bO && bO.closest("[data-pad-friends-column]") ? [zO] : tO), LO.push(...wO);
                const UO = "home" === kO.layer.kind;
                return Ek(kO.root) || !XE(kO.root) && !kk(kO) ? UO && LO.push({
                  glyphs: uz("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : LO.push({
                  glyphs: uz("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), UO && (LO.push(...qz("inventory", "controller:menusFriends")), DO || LO.push({
                  glyphs: uz("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), LO.push(...qz("pause", hE.b ? "general:menu" : "controller:menusSettings")), LO.push(...qz("leaderboard", "controller:menusNotifications"))), "inGame" === BO.e.get("gameState") && "popup" !== kO.layer.kind && (0, BE.s)() && LO.push(...xz()), LO.push({
                  glyphs: uz("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), LO
              })(),
              EO = az(DO.current),
              kO = ((OO, yO) => `${OO.map((OO=>`${OO.glyphs.join("+")}:${OO.labelKey}`)).join("|")}@${yO}`)(yO, EO);
            kO !== OO && (OO = kO, (0, dO.unstable_batchedUpdates)((() => {
              HO(yO), bO(EO)
            }))), Cz(DO.current)
          };
          yO(), UO.current = yO;
          const EO = requestAnimationFrame(yO),
            kO = setInterval(yO, 150);
          return () => {
            UO.current = null, cancelAnimationFrame(EO), clearInterval(kO), Cz(null)
          }
        }), [RO]), (0, TO.useLayoutEffect)((() => {
          if (!RO) return;
          if (0 === nO.length) return void Cz(null);
          const OO = az(DO.current);
          OO === wO ? Cz(DO.current) : bO(OO)
        }), [RO, nO, wO]), RO && 0 !== nO.length ? (0, xO.jsx)("div", {
          ref: DO,
          className: "PadButtonHintBar SmallTextBold",
          style: null === wO ? void 0 : {
            bottom: wO
          },
          "aria-hidden": !0,
          children: nO.map((yO => (0, xO.jsxs)("div", {
            className: "PadButtonHint",
            children: [yO.glyphs.map((OO => (0, xO.jsx)(FL, {
              glyph: OO,
              className: "PadButtonHintGlyph"
            }, OO))), (0, xO.jsx)("span", {
              children: OO(yO.labelKey)
            })]
          }, yO.labelKey)))
        }) : null
      };
    var rz = EO(2167);
    const Wz = [SO.d, "label", "[data-pad-slider]"].join(","),
      Az = "data-pad-cursor-probe",
      ez = OO => {
        var yO;
        const EO = (OO => {
          const yO = [];
          for (let kO = OO; kO && kO !== document.body && kO !== document.documentElement && (yO.push(kO), !(yO.length > 8)); kO = kO.parentElement);
          const EO = document.documentElement.classList.contains(tO.n) ? yO[yO.length - 1] : void 0;
          null === EO || void 0 === EO || EO.setAttribute(Az, "");
          try {
            return yO.map((OO => ({
              element: OO,
              cursor: getComputedStyle(OO).cursor
            })))
          } finally {
            null === EO || void 0 === EO || EO.removeAttribute(Az)
          }
        })(OO);
        if ("pointer" !== (null === (yO = EO[0]) || void 0 === yO ? void 0 : yO.cursor)) return null;
        let kO = 0;
        for (; kO + 1 < EO.length && "pointer" === EO[kO + 1].cursor;) kO++;
        return EO[kO].element
      },
      Sz = (OO, yO, EO, kO) => {
        const LO = kO.root.contains(OO) ? kO.root : null;
        for (let zO = OO; zO && zO !== document.body && zO !== document.documentElement; zO = zO.parentElement) {
          if (zO instanceof HTMLElement && vO(zO, yO) && sO(zO, yO, EO)) return zO;
          if (zO === LO) break
        }
        return "home" === kO.layer.kind || "gamePage" === kO.layer.kind ? ((OO, yO) => {
          const EO = document.scrollingElement;
          return EO instanceof HTMLElement && ![document.documentElement, document.body].some((yO => {
            const EO = getComputedStyle(yO),
              kO = "y" === OO ? EO.overflowY : EO.overflowX;
            return "hidden" === kO || "clip" === kO
          })) && sO(EO, OO, yO) ? EO : null
        })(yO, EO) : null
      };
    const Mz = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, wO.c)(gO.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const OO = hO.e.register({
              name: "cursor",
              isActive: () => "cursor" === Zk(),
              onFrame: OO => {
                this.onFrame(OO)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: OO => (0, hO.h)(OO) || OO === (0, QO.i)("menuConfirm") && (0, aO.H)((0, tO.c)())
            }),
            yO = (0, Qk.h)((OO => {
              const yO = OO.getRoot();
              yO && this.layerPoints.delete(yO), yO === this.layerRoot && (this.layerRoot = null)
            })),
            EO = HO.l.subscribe("appManagerUpdated|activeInputDevice", (OO => {
              "gamepad" !== OO && this.active && !this.hidden && this.hide()
            }));
          return () => {
            OO(), yO(), HO.l.unsubscribe(EO), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, tO.i)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Bh()
        }
        activate(OO) {
          this.active = !0, this.hidden = !1;
          const yO = ck();
          !yO || yO.root && yO.root !== OO.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(OO), this.jumpTo(yO.point))
        }
        jumpTo(OO) {
          this.state = {
            x: OO.x,
            y: OO.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Bh())
        }
        onFrame(OO) {
          const yO = (0, Qk.g)();
          if (!yO) return;
          if (this.active || this.activate(yO), this.followPage(yO)) return;
          this.followLayer(yO);
          const EO = OO.wokeDevice ? (0, tO.c)() : null;
          if (EO && this.jumpTo(EO), !(0, tO.i)()) return void this.hide();
          const kO = (0, QO.i)("menuToggleCursor");
          if (OO.wasPressed(kO)) return hO.e.consumeButton(kO), void Kk(this.getHandoff(null));
          if (this.handBackToFocus(OO)) return;
          const LO = (0, QO.i)("menuConfirm"),
            zO = (0, QO.i)("menuSecondary");
          if (OO.wasPressed((0, QO.i)("menuBack"))) return (0, aO.j)(yO.root) || (0, aO.d)(yO.root) || (0, Qk.d)(), void this.Bh();
          if (nk(null, OO, yO)) return OO.wasReleased(LO) && this.press && (this.updateHit(!1), this.updateConfirm(OO, LO)), void this.Bh();
          if (document.pointerLockElement) return void this.hide();
          const nO = vk() ? {
              x: 0,
              y: 0
            } : (OO => {
              const yO = (OO, yO) => (OO ? 1 : 0) - (yO ? 1 : 0);
              return {
                x: yO(OO.isHeld("Right"), OO.isHeld("Left")),
                y: yO(OO.isHeld("Down"), OO.isHeld("Up"))
              }
            })(OO),
            dO = (0, VO.i)().moveDeadzone,
            BO = ((OO, yO) => {
              const EO = (0, gO.i)(OO, KO(yO));
              return Math.hypot(EO.x, EO.y)
            })(OO.leftStick, dO) > 0 || 0 !== nO.x || 0 !== nO.y;
          if (this.hidden) {
            const yO = OO.wasPressed(LO),
              EO = OO.wasPressed(zO);
            if (!BO && !fO(OO.rightStick) && !yO && !EO && !OO.wokeDevice) return void this.Bh();
            if (this.hidden = !1, this.updateHit(!1), yO || EO) return yO && (this.press = {
              kind: "ignored"
            }, OO.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Bh()
          }
          this.movePendingPageStart(BO);
          const HO = this.getPoint();
          this.state = FO(this.state, {
            stick: OO.leftStick,
            moveDeadzone: dO,
            dpad: nO,
            dtMs: OO.dtMs,
            cursorSpeedPercent: (0, VO.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const wO = this.state.x !== HO.x || this.state.y !== HO.y,
            bO = [LO, zO].some((yO => OO.wasPressed(yO) || OO.wasReleased(yO)));
          (wO || bO || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(wO), this.updateConfirm(OO, LO), this.updateSecondary(OO, zO), this.updateScroll(OO, yO), this.Bh()
        }
        followPage(OO) {
          const yO = "home" === OO.layer.kind || "gamePage" === OO.layer.kind,
            EO = this.page;
          if (this.page = yO ? {
              key: (0, Qk.m)(OO.layer),
              root: OO.root
            } : null, !this.page || !EO || EO.root !== OO.root || EO.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(OO), "hybrid" === Rk()) return bk = null, gk = null, Dk.lock(), !0;
          const {
            key: kO
          } = this.page;
          return this.pendingPageStart = {
            root: OO.root,
            key: kO,
            returning: Mk.notePageEnteredByCursor(kO),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(OO) {
          const yO = this.pendingPageStart;
          if (!yO) return;
          if (OO || yO.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const EO = yO.returning ? Mk.recallStop(yO.root, yO.key) : null;
          if (!EO && yO.returning && performance.now() - yO.enteredAtMs < 1e3) return;
          const kO = null !== EO && void 0 !== EO ? EO : Mk.pickInitial(yO.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: yO.enteredAtMs
          });
          kO && (this.pendingPageStart = null, this.jumpTo((0, aO.z)(kO)))
        }
        setLayer(OO) {
          this.layerRoot = OO.root, this.layerOrder = OO.order
        }
        followLayer(OO) {
          var yO;
          if (OO.root === this.layerRoot) return;
          null !== (yO = this.layerRoot) && void 0 !== yO && yO.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const EO = this.layerPoints.get(OO.root),
            kO = EO && OO.order <= this.layerOrder ? EO : Mk.getLayerStartPoint(OO.root);
          this.setLayer(OO), this.jumpTo(kO)
        }
        getHandoff(OO) {
          var yO;
          return {
            point: this.getPoint(),
            element: null !== (yO = this.interactive) && void 0 !== yO ? yO : this.findDraggedSliderNearby(),
            direction: OO
          }
        }
        findDraggedSliderNearby() {
          const OO = this.draggedSlider;
          if (null === OO || void 0 === OO || !OO.isConnected) return null;
          const yO = OO.getBoundingClientRect(),
            {
              y: EO
            } = this.getPoint();
          return EO >= yO.top - 40 && EO <= yO.bottom + 40 ? OO : null
        }
        handBackToFocus(OO) {
          if (!vk()) return !1;
          const yO = gO.x.find((yO => OO.wasPressed(yO)));
          return !!yO && (EO = this.getHandoff(yO), bk = Vk(EO), gk = null, Dk.lock(), hO.e.handOffHeldInput(), !0);
          var EO
        }
        getAssistContext() {
          const OO = this.interactive;
          if (null === OO || void 0 === OO || !OO.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const yO = OO.getBoundingClientRect();
          if (yO.width > .4 * window.innerWidth || yO.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const EO = (0, VO.i)().cursorMagnetism && !(0, rz.f)(OO) && !OO.closest("[data-pad-slider]"),
            kO = this.magnet && this.magnet !== OO && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : yO;
          return {
            overInteractive: !0,
            magnetTarget: EO ? {
              x: kO.left + kO.width / 2,
              y: kO.top + kO.height / 2
            } : null
          }
        }
        updateHit(OO) {
          this.lastHitTestMs = performance.now();
          const yO = this.getPoint(),
            EO = document.elementFromPoint(yO.x, yO.y),
            kO = EO && !(0, DO.i)(EO) && (OO => {
              var yO;
              const EO = (0, Qk.g)();
              return !(EO && !EO.root.contains(OO) && !OO.closest(".tooltip-container")) || !(null !== (yO = document.getElementById("root")) && void 0 !== yO && yO.contains(OO))
            })(EO) ? EO : null;
          if (kO !== this.hit) return (0, aO.q)(this.hit, kO, yO), this.hit = kO, void this.setInteractive(kO ? (OO => {
            const yO = OO.closest(Wz);
            if (yO) {
              var EO, kO;
              const OO = null !== (EO = null === (kO = yO.parentElement) || void 0 === kO ? void 0 : kO.closest("[data-pad-focusable]")) && void 0 !== EO ? EO : yO;
              return (0, SO.w)(OO) ? {
                element: null,
                magnet: null
              } : {
                element: OO,
                magnet: yO
              }
            }
            const LO = ez(OO);
            return {
              element: LO,
              magnet: LO
            }
          })(kO) : {
            element: null,
            magnet: null
          });
          OO && kO && (0, aO.q)(kO, kO, yO)
        }
        setInteractive(OO) {
          let {
            element: yO,
            magnet: EO
          } = OO;
          this.interactive = yO, this.magnet = EO
        }
        clearHover() {
          this.hit && (0, aO.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const OO = this.hit;
          if (!OO || (0, aO.E)(OO)) return {
            kind: "ignored"
          };
          const yO = (0, mk.b)(OO),
            EO = OO.closest("[data-pad-slider]");
          return yO && EO ? {
            kind: "slider",
            slider: EO,
            adjuster: yO
          } : ((0, aO.s)(OO, this.getPoint()), {
            kind: "pointer",
            target: OO
          })
        }
        applySliderFraction(OO) {
          var yO;
          const EO = OO.slider.getBoundingClientRect(),
            kO = EO.height > EO.width,
            LO = null === (yO = OO.slider.querySelector("[data-pad-slider-handle]")) || void 0 === yO ? void 0 : yO.getBoundingClientRect(),
            zO = LO ? kO ? LO.height : LO.width : 0,
            nO = (kO ? EO.height : EO.width) - zO;
          if (nO <= 0) return;
          const dO = kO ? EO.bottom - zO / 2 - this.state.y : this.state.x - EO.left - zO / 2;
          OO.adjuster.setFraction(Math.max(0, Math.min(1, dO / nO)))
        }
        updateConfirm(OO, yO) {
          OO.wasPressed(yO) && (this.press = OO.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const EO = this.press;
          if (!EO) return;
          if (OO.isHeld(yO)) return "slider" === EO.kind && this.applySliderFraction(EO), void this.updateRepeat();
          this.press = null;
          const kO = this.repeated;
          if (this.endRepeat(), !OO.wasReleased(yO)) return void this.endPressWithoutClick(EO);
          const LO = this.getPoint(),
            zO = this.hit;
          if ("slider" === EO.kind && EO.adjuster.endDrag(), "pointer" === EO.kind) {
            const OO = null !== zO && void 0 !== zO ? zO : EO.target.isConnected ? EO.target : null;
            OO && (0, aO.u)(OO, LO);
            const yO = zO && EO.target.isConnected && !kO ? ((OO, yO) => {
              for (let EO = OO; EO; EO = EO.parentElement)
                if (EO.contains(yO)) return EO;
              return null
            })(EO.target, zO) : null;
            yO && (Mk.noteCursorActivation(yO), (0, DO.e)(yO, new MouseEvent("click", (0, aO.M)(LO, 0, 0))), (0, aO.f)(yO), (0, aO.L)(yO) && (0, aO.K)(yO))
          }
        }
        beginRepeat() {
          var OO, yO, EO;
          const kO = null !== (OO = null === (yO = this.hit) || void 0 === yO ? void 0 : yO.closest("[data-pad-repeat]")) && void 0 !== OO ? OO : null;
          this.repeatStop = kO, this.repeatKey = null !== (EO = null === kO || void 0 === kO ? void 0 : kO.getAttribute("data-pad-repeat")) && void 0 !== EO ? EO : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const OO = this.repeatStop;
          if (!OO) return;
          const yO = this.hit;
          OO.isConnected && !(0, SO.w)(OO) && OO.getAttribute("data-pad-repeat") === this.repeatKey && yO && OO.contains(yO) ? OO.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Mk.noteCursorActivation(OO), (0, DO.e)(OO, new MouseEvent("click", (0, aO.M)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(OO) {
          "slider" === OO.kind && OO.adjuster.endDrag(), "pointer" === OO.kind && OO.target.isConnected && (0, aO.u)(OO.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(OO, yO) {
          OO.wasPressed(yO) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !OO.isHeld(yO) && (this.secondaryArmed = !1, OO.wasReleased(yO) && this.hit && (0, aO.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(OO, yO) {
          const EO = GO(OO.rightStick, OO.dtMs);
          if (0 === EO.x && 0 === EO.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + EO.x,
            y: this.scrollRemainder.y + EO.y
          };
          const kO = Math.trunc(this.scrollRemainder.x),
            LO = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - kO,
            y: this.scrollRemainder.y - LO
          };
          const zO = this.hit;
          if (!zO) return;
          let nO = !1;
          if (0 !== LO) {
            const OO = Sz(zO, "y", LO > 0 ? 1 : -1, yO);
            OO && (OO.scrollBy({
              top: LO,
              behavior: "instant"
            }), nO = !0)
          }
          if (0 !== kO) {
            const OO = Sz(zO, "x", kO > 0 ? 1 : -1, yO);
            OO && (OO.scrollBy({
              left: kO,
              behavior: "instant"
            }), nO = !0)
          }
          nO && (this.lastHitTestMs = -1 / 0)
        }
        Bh() {
          PO.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      On = () => {
        const OO = (0, TO.useMemo)((() => new YO), []),
          yO = (0, tO.w)();
        return (0, TO.useEffect)((() => {
          if (!yO) return;
          let EO = 0,
            kO = {
              of: null,
              atMs: 0,
              list: []
            };
          const LO = document.getElementsByClassName(Jk),
            zO = OO => {
              for (const yO of [...LO]) yO !== OO && yO.classList.remove(Jk)
            },
            nO = () => {
              var yO;
              EO = requestAnimationFrame(nO);
              const LO = (() => {
                const OO = Mk.getFocused();
                if (Mk.isActive() && null !== OO && void 0 !== OO && OO.isConnected) return OO;
                const yO = Mz.getHighlighted();
                return null !== yO && void 0 !== yO && yO.isConnected ? yO : null
              })();
              zO(LO), LO && !LO.classList.contains(Jk) && LO.classList.add(Jk);
              const dO = null !== (yO = null === LO || void 0 === LO ? void 0 : LO.closest("[data-pad-reticle-box]")) && void 0 !== yO ? yO : LO;
              OO.show(dO ? ((OO, yO) => {
                let EO = OO.left,
                  kO = OO.top,
                  LO = OO.right,
                  zO = OO.bottom;
                for (const nO of yO) {
                  if (!nO) continue;
                  const OO = iO(nO);
                  EO = Math.max(EO, OO.left), kO = Math.max(kO, OO.top), LO = Math.min(LO, OO.right), zO = Math.min(zO, OO.bottom)
                }
                return LO <= EO || zO <= kO ? null : {
                  left: EO,
                  top: kO,
                  width: LO - EO,
                  height: zO - kO
                }
              })(dO.getBoundingClientRect(), (OO => {
                const yO = performance.now();
                return (kO.of !== OO || yO - kO.atMs > 500) && (kO = {
                  of: OO,
                  atMs: yO,
                  list: [JO(OO, "y"), JO(OO, "x")]
                }), kO.list
              })(dO)) : null)
            };
          return EO = requestAnimationFrame(nO), () => {
            cancelAnimationFrame(EO), zO(null), OO.hide()
          }
        }), [yO, OO]), (0, xO.jsx)(XO, {
          placer: OO,
          className: "PadFocusRing"
        })
      },
      yn = (OO, yO) => {
        OO.style.transform = `translate3d(${yO.x}px, ${yO.y}px, 0)`, OO.classList.toggle("Visible", yO.visible), OO.classList.toggle("Pressed", yO.pressed)
      },
      En = () => {
        const OO = (0, TO.useRef)(null);
        return (0, TO.useEffect)((() => {
          const yO = PO.subscribe((yO => {
            OO.current && yn(OO.current, yO)
          }));
          return OO.current && yn(OO.current, PO.get()), yO
        }), []), (0, xO.jsx)("div", {
          ref: OO,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, xO.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      kn = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Ln = "PadOverThirdParty",
      zn = new Set(kn.map((OO => OO.id))),
      nn = () => {
        const OO = kn.map((OO => {
            let {
              id: yO,
              find: EO,
              startSelectors: kO
            } = OO;
            return (0, Qk.j)({
              id: yO,
              kind: "popup",
              getRoot: () => {
                const OO = EO(),
                  yO = OO ? ((OO, yO) => {
                    var EO;
                    for (const kO of yO) {
                      const yO = OO.querySelector(kO);
                      if (yO) return yO
                    }
                    return null !== (EO = [...OO.querySelectorAll("button")].find((OO => !OO.matches(".fc-cta-consent")))) && void 0 !== EO ? EO : null
                  })(OO, kO) : null;
                if (OO && yO && !yO.hasAttribute("data-pad-default-focus")) {
                  for (const yO of OO.querySelectorAll("[data-pad-default-focus]")) yO.removeAttribute("data-pad-default-focus");
                  for (const yO of OO.querySelectorAll("[data-pad-hint-bar-avoid]")) yO.removeAttribute("data-pad-hint-bar-avoid");
                  yO.setAttribute("data-pad-default-focus", ""), ((OO, yO) => {
                    let EO = OO;
                    for (let kO = OO.parentElement; kO && yO.contains(kO) && !(kO.getBoundingClientRect().height >= window.innerHeight / 2); kO = kO.parentElement) EO = kO;
                    return EO
                  })(yO, OO).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return OO
              },
              close: null,
              memoryKey: null
            })
          })),
          yO = document.documentElement,
          EO = nO.g.onFrame((() => {
            const OO = (0, tO.i)() ? (0, Qk.g)() : null,
              EO = !!OO && (kO = OO.layer, zn.has(kO.id));
            var kO;
            yO.classList.contains(Ln) !== EO && yO.classList.toggle(Ln, EO)
          }));
        return () => {
          for (const yO of OO) yO();
          EO(), yO.classList.remove(Ln)
        }
      },
      dn = "PadLargePointer",
      Bn = () => {
        (0, TO.useEffect)((() => {
          const OO = (0, DO.g)(document.body),
            yO = Mk.install(),
            EO = Mz.install(),
            kO = nn();
          return () => {
            OO(), yO(), EO(), kO()
          }
        }), []);
        const {
          largePointer: OO
        } = (0, VO.p)(), yO = (0, lz.x)() && OO;
        return (0, TO.useEffect)((() => {
          if (yO) return document.documentElement.classList.add(dn), () => {
            document.documentElement.classList.remove(dn)
          }
        }), [yO]), (0, dO.createPortal)((0, xO.jsxs)(xO.Fragment, {
          children: [(0, xO.jsx)(Pz, {}), (0, xO.jsx)(On, {}), (0, xO.jsx)(En, {})]
        }), document.body)
      };
    var Hn = EO(11673),
      Qn = EO(11694),
      hn = EO(11680);
    EO(11729);
    const Vn = (OO, yO) => {
        const [EO, kO] = (0, TO.useState)(!1), [LO, zO] = (0, TO.useState)(null), nO = (0, TO.useRef)(null), dO = (0, TO.useCallback)((OO => {
          nO.current = OO, zO(OO)
        }), []), BO = (0, TO.useCallback)((() => {
          kO(!1), dO(null)
        }), [dO]), QO = (0, TO.useCallback)((() => {
          kO(!0)
        }), []), hO = (0, TO.useCallback)(((OO, yO) => {
          dO((0, hn.H)(OO, yO, nO.current))
        }), [dO]);
        return (0, TO.useLayoutEffect)((() => (yO(EO), (0, Tz.r)(OO, EO), HO.l.Bh(Tz.m), () => {
          yO(!1), (0, Tz.r)(OO, !1), HO.l.Bh(Tz.m)
        })), [EO, OO, yO]), (0, bL.g)("appManagerUpdated|activeInputDevice", (OO => {
          "gamepad" !== OO && BO()
        })), (0, bL.g)("appManagerUpdated|gameState", (OO => {
          "inGame" !== OO && BO()
        })), (0, bL.g)("appManagerUpdated|menuStack", (() => {
          (0, BE.o)() && BO()
        })), {
          open: EO,
          picked: LO,
          pickedRef: nO,
          show: QO,
          aim: hO,
          close: BO
        }
      },
      tn = OO => {
        let {
          className: yO,
          slotCount: EO,
          picked: kO,
          slotLabel: LO,
          renderSlot: zO,
          centre: nO
        } = OO;
        const dO = Array.from({
          length: EO
        }, ((OO, yO) => yO));
        return (0, xO.jsx)("div", {
          className: qO()("EmoteWheelOverlay PadRadialWheel", yO),
          children: (0, xO.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * hn.u + "rem",
              height: 2 * hn.u + "rem"
            },
            children: [(0, xO.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${hn.p} ${hn.p}`,
              children: [dO.map((OO => (0, xO.jsx)("path", {
                d: (0, hn.y)(OO, EO, hn.i, hn.j, hn.l),
                className: qO()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: OO === kO
                }),
                "aria-label": LO(OO)
              }, OO))), (0, xO.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: hn.i,
                cy: hn.i,
                r: hn.l
              }), (0, xO.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: hn.i,
                cy: hn.i,
                r: hn.j
              }), null !== kO && (0, xO.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, hn.y)(kO, EO, hn.i, hn.j, hn.l)
              })]
            }), dO.map((OO => {
              const yO = (0, hn.C)(OO, EO);
              return (0, xO.jsx)("div", {
                className: qO()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: OO === kO
                }),
                style: {
                  left: `calc(50% + ${hn.e*Math.cos(yO)}rem)`,
                  top: `calc(50% + ${hn.e*Math.sin(yO)}rem)`
                },
                "aria-hidden": !0,
                children: zO(OO)
              }, OO)
            })), (0, xO.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: nO
            })]
          })
        })
      },
      gn = Hz.c.length,
      wn = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = Vn("chat", TE.l), EO = (0, fz.u)();
        return (0, bL.g)(TE.k, (() => {
          yO.open || (0, Hn.d)() || (0, Qn.u)() || "inGame" !== BO.e.get("gameState") || (0, BE.o)() || !(0, iE.b)() || yO.show()
        })), (0, bL.g)(TE.e, (OO => {
          yO.open && yO.aim(OO, gn)
        })), (0, bL.g)(TE.j, (() => {
          var OO;
          if (!yO.open) return;
          const kO = yO.pickedRef.current;
          null !== kO ? Hz.f.claim(performance.now()) && (yO.close(), null === (OO = (0, iE.b)()) || void 0 === OO || OO.sendLine(EO[kO])) : yO.close()
        })), (0, bL.g)(TE.g, yO.close), yO.open ? (0, xO.jsx)(tn, {
          className: "QuickChatWheel",
          slotCount: gn,
          picked: yO.picked,
          slotLabel: OO => EO[OO],
          renderSlot: OO => EO[OO],
          centre: null !== yO.picked ? EO[yO.picked] : OO("controller:quickChatPick")
        }) : null
      },
      bn = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = Vn("actionButton", Qn.v), [EO, kO] = (0, TO.useState)([]);
        if ((0, bL.g)(Qn.m, (OO => {
            yO.open || (0, Hn.d)() || (0, TE.b)() || "inGame" !== BO.e.get("gameState") || (0, BE.o)() || (kO(OO), yO.show())
          })), (0, bL.g)(Qn.b, (OO => {
            yO.open && yO.aim(OO, EO.length)
          })), (0, bL.g)(Qn.i, (() => {
            if (!yO.open) return;
            const OO = yO.pickedRef.current;
            yO.close(), null !== OO && HO.l.Bh(Qn.q, EO[OO])
          })), (0, bL.g)(Qn.e, yO.close), !yO.open) return null;
        const zO = null !== yO.picked ? EO[yO.picked] : null;
        return (0, xO.jsx)(tn, {
          className: "ActionWheel",
          slotCount: EO.length,
          picked: yO.picked,
          slotLabel: yO => {
            const kO = EO[yO];
            return "reload" === kO.kind ? OO("controller:gameplayReload") : "customButton" === kO.kind ? kO.description || kO.icon : "touchButton" === kO.kind && "string" === typeof kO.label ? kO.label : ""
          },
          renderSlot: OO => (0, xO.jsx)(GL, {
            action: EO[OO]
          }),
          centre: zO ? (0, xO.jsx)(GL, {
            action: zO
          }) : OO("controller:actionWheelPick")
        })
      };
    var Dn = EO(92);
    const Un = () => ((0, TO.useEffect)((() => {
        var OO, yO;
        const EO = (0, DO.g)(document.getElementById("root")),
          kO = (0, tO.e)(),
          LO = (() => {
            const OO = [HO.l.subscribe(EL.f, (() => {
                nL("blockBreak")
              })), HO.l.subscribe("damagedByOtherPlayer", (0, yL.g)((() => {
                nL("damage")
              }))), HO.l.subscribe("yourAttackHit", (0, yL.g)((OO => {
                let {
                  hitSelf: yO
                } = OO;
                yO || nL("hit")
              })))],
              yO = nO.g.onActivePadChanged((OO => {
                OO && nL("connect")
              }));
            return () => {
              for (const yO of OO) HO.l.unsubscribe(yO);
              yO()
            }
          })(),
          zO = (() => {
            const OO = new VL({
              getVisitId: hL.getVisitSessionId,
              peekVisitId: hL.peekVisitSessionId,
              readReportedVisitId: () => {
                const OO = QL.k.getItem(tL);
                return "string" === typeof OO ? OO : null
              },
              writeReportedVisitId: OO => {
                QL.k.setItem(tL, OO)
              },
              isPadActive: tO.i,
              getPadFamily: () => {
                var OO, yO;
                return null !== (OO = null === (yO = nO.g.getActivePad()) || void 0 === yO ? void 0 : yO.family) && void 0 !== OO ? OO : null
              },
              canReport: BL.isBloxdGa4Ready,
              getInputType: HL.d,
              Dh: BL.logControllerUsedToGtag
            });
            let yO = 0,
              EO = null;
            const kO = LO => {
                null === EO && ("notReady" !== OO.check(LO) || null !== EO || yO >= 20 || (yO++, EO = setTimeout((() => {
                  EO = null, kO(!1)
                }), 3e3)))
              },
              LO = HO.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                kO(!0)
              })),
              zO = (0, hL.onVisitStarted)((() => {
                yO = 0, kO(!0)
              }));
            return () => {
              HO.l.unsubscribe(LO), zO(), null !== EO && clearTimeout(EO)
            }
          })(),
          dO = nO.g.onFrame(((OO, yO, EO) => {
            const kO = (0, tO.l)(OO, EO);
            hO.e.dispatch(OO, yO, kO)
          }));
        let QO = null !== (OO = null === (yO = nO.g.getActivePad()) || void 0 === yO ? void 0 : yO.family) && void 0 !== OO ? OO : null;
        const gO = nO.g.onActivePadChanged((OO => {
            var yO, EO;
            (hO.e.reset(), (0, tO.r)(), HO.l.Bh(nO.e, OO), (null !== (yO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== yO ? yO : null) !== QO) && (QO = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.family) && void 0 !== EO ? EO : null, HO.l.Bh(VO.d, (0, VO.i)()));
            !OO && (0, tO.i)() && (0, tO.u)(BO.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          wO = () => {
            "visible" !== document.visibilityState && hO.e.clear()
          },
          bO = () => {
            hO.e.clear()
          };
        document.addEventListener("visibilitychange", wO), window.addEventListener("blur", bO), nO.g.start(), (0, dL.h)();
        const UO = null;
        return () => {
          EO(), kO(), LO(), zO(), dO(), gO(), document.removeEventListener("visibilitychange", wO), window.removeEventListener("blur", bO), nO.g.stop(), null === UO || void 0 === UO || UO()
        }
      }), []), (0, xO.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, xO.jsx)(sL, {}), (0, xO.jsx)(NL, {}), (0, xO.jsx)(IL, {}), (0, xO.jsx)(oz, {}), (0, xO.jsx)(Bn, {}), (0, xO.jsx)(wn, {}), (0, xO.jsx)(bn, {})]
      })),
      Rn = () => Dn.featureFlags.useControllerSupport ? (0, xO.jsx)(Un, {}) : null;
    var Kn = EO(11046),
      cn = EO(11737);
    const Fn = new Set(dL.g),
      fn = OO => `${cn.h}${(0,VO.l)()}/${OO}`,
      Gn = OO => {
        if (!(0, cn.g)(OO)) return null;
        const [yO, EO] = OO.slice(cn.h.length).split("/");
        return (0, Kn.h)(yO) && Fn.has(EO) ? (0, dL.e)(yO, EO) : null
      };
    var Zn = EO(11745);
    const vn = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, tO.w)(), {
          gameState: EO,
          isUiHidden: kO
        } = (0, BO.r)(["gameState", "isUiHidden"]), {
          hideButtonHints: zO,
          sneakMode: nO
        } = (0, VO.p)(), [dO, HO] = (0, TO.useState)(Zn.b);
        return (0, bL.g)(jL.v, HO), yO && !kO && "inGame" === EO && dO ? (0, xO.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!zO && (0, xO.jsx)(FL, {
            glyph: (0, QO.i)("toggle" === nO ? "sneak" : "sneakToggle")
          }), (0, xO.jsx)("span", {
            children: OO("controller:gameplaySneaking")
          })]
        }) : null
      },
      Jn = 12,
      pn = OO => {
        let {
          trigger: yO,
          className: EO,
          children: kO
        } = OO;
        const LO = (0, TO.useRef)(null);
        return (0, TO.useEffect)((() => {
          let OO = 0;
          const EO = JO(yO, "y"),
            kO = () => {
              OO = requestAnimationFrame(kO);
              const zO = LO.current;
              if (!zO || null === yO || void 0 === yO || !yO.isConnected) return;
              const {
                left: nO,
                top: dO
              } = function(OO, yO, EO) {
                let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const zO = OO.left + OO.width / 2,
                  nO = Math.max(Jn, EO.width - Jn - yO.width),
                  dO = Math.min(Math.max(zO - yO.width / 2, Jn), nO),
                  BO = EO.height - kO;
                let HO = 0,
                  QO = BO;
                if (LO) {
                  const OO = Math.max(0, LO.top),
                    kO = Math.min(BO, LO.bottom);
                  kO - OO >= Math.max(EO.height / 2, yO.height + 24) && (HO = OO, QO = kO)
                }
                const hO = OO.top + OO.height / 2 < (HO + QO) / 2 ? QO - Jn - yO.height : HO + Jn;
                return {
                  left: dO,
                  top: Math.max(Jn, hO)
                }
              }(yO.getBoundingClientRect(), {
                width: zO.offsetWidth,
                height: zO.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Iz)) || 0, null !== EO && void 0 !== EO && EO.isConnected ? EO.getBoundingClientRect() : null);
              zO.style.transform = `translate3d(${Math.round(nO)}px, ${Math.round(dO)}px, 0)`, zO.style.visibility = "visible"
            };
          return kO(), () => {
            cancelAnimationFrame(OO)
          }
        }), [yO]), (0, xO.jsx)("div", {
          ref: LO,
          className: EO,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: kO
        })
      };
    var mn = EO(1674),
      jn = EO(11753),
      sn = EO(1768),
      Tn = EO(4123),
      un = EO(11756),
      qn = EO(11763);
    const xn = {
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
          t: OO
        } = (0, LO.B)(), yO = (0, tO.w)(), EO = (0, jn.b)(), kO = (0, uL.k)("_tasks"), zO = (0, uL.k)("_availableLeaderboards");
        if (!yO) return null;
        const nO = (OO => {
          let {
            hasShop: yO,
            hasTasksOrLeaderboards: EO,
            canInvite: kO
          } = OO;
          const LO = [];
          return yO && LO.push("shop"), EO && LO.push("tasks"), kO && LO.push("invite"), LO.push("leave"), LO
        })({
          hasShop: EO,
          hasTasksOrLeaderboards: !(!kO && !zO),
          canInvite: (0, Tn.b)()
        });
        return (0, xO.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: nO.map((yO => {
            const {
              icon: EO,
              labelKey: kO
            } = xn[yO], LO = "leave" === yO ? sn.N : sn.d;
            return (0, xO.jsx)(LO, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (OO => {
                  switch (OO) {
                    case "shop":
                      return HO.l.Bh(qn.j), void HE.c.openPage(dE.m.SHOP);
                    case "tasks":
                      return void HE.c.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Tn.g)();
                    case "leave":
                      (0, un.e)()
                  }
                })(yO)
              },
              children: (0, xO.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, xO.jsx)(mn.c, {
                  name: EO
                }), (0, xO.jsx)("span", {
                  children: OO(kO)
                })]
              })
            }, yO)
          }))
        })
      };
    var In = EO(2407);
    const Yn = gO.v,
      Xn = ["forward", "backward", "left", "right", "sprint"],
      an = OO => OO.ctrlKey || OO.altKey || "Alt" === OO.key || "ArrowUp" === OO.key || "ArrowDown" === OO.key || "Tab" === OO.code || "/" === OO.key || "Slash" === OO.code;
    class Cn {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(gO.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(OO) {
        this.armed = OO
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || yO ? !OO.repeat && this.swallowedKeys.delete(OO.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(OO.code),
          continues: !1
        } : "Escape" === OO.key || OO.repeat && !this.swallowedKeys.has(OO.code) ? {
          swallow: !1,
          continues: !1
        } : EO ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(OO.code), {
          swallow: !0,
          continues: (0, tO.g)(OO)
        })
      }
      onKeyUp(OO) {
        return this.swallowedKeys.delete(OO.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const LO = (0, gO.q)(OO.values, this.previousHeld),
          zO = null === EO ? -1 : (0, gO.m)(EO),
          nO = zO >= 0 && LO[zO] && !this.previousHeld[zO],
          dO = LO.some(((OO, yO) => OO && !this.previousHeld[yO] && yO !== zO)),
          BO = Math.hypot(OO.leftStick.x, OO.leftStick.y) >= Yn,
          HO = Math.hypot(OO.rightStick.x, OO.rightStick.y) >= Yn,
          QO = BO && !this.leftStickWasPressed || HO && !this.rightStickWasPressed;
        this.previousHeld = LO, this.leftStickWasPressed = BO, this.rightStickWasPressed = HO;
        let hO = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, hO = !0);
        const VO = !yO && nO && !kO,
          tO = !VO && this.armed && !yO && (dO || QO);
        return (VO || tO) && (this.consumeNextFrame = !0, this.consumeAfterContinue = tO, hO = !0), {
          continues: tO,
          back: VO,
          consumeHeld: hO
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Pn = new Set([...In.k, ...In.C]),
      rn = OO => ((OO, yO, EO) => {
        const kO = Object.keys(yO).filter((kO => !EO.has(kO) && yO[kO].includes(OO)));
        return kO.length > 0 && kO.every((OO => Xn.includes(OO)))
      })(OO, In.w, Pn),
      Wn = (OO, yO, EO) => {
        const kO = new Cn,
          LO = OO => {
            if (!OO.isTrusted) return;
            const {
              swallow: EO,
              continues: LO
            } = kO.onKeyDown(OO, !(0, tO.z)(OO) || (0, OL.j)() || (0, BE.o)(), rn(OO.code));
            EO && (OO.stopImmediatePropagation(), an(OO) && OO.preventDefault()), LO && ((0, tO.u)("keyboardMouse"), yO())
          },
          zO = OO => {
            OO.isTrusted && kO.onKeyUp(OO) && (OO.stopImmediatePropagation(), an(OO) && OO.preventDefault())
          },
          dO = () => {
            kO.forgetKeys()
          };
        window.addEventListener("keydown", LO, !0), window.addEventListener("keyup", zO, !0), window.addEventListener("blur", dO);
        const BO = nO.g.onFrame((OO => {
            const LO = hO.e.getActiveConsumerName(),
              zO = EO(),
              nO = zO ? (0, QO.i)("menuBack") : null,
              dO = null !== LO && "gameplay" !== LO,
              {
                continues: BO,
                back: HO,
                consumeHeld: gO
              } = kO.onPadFrame(OO, dO, nO, (0, tO.k)(OO));
            if (gO) {
              const OO = (0, VO.i)().swapSticks ? "right" : "left";
              hO.e.consumeAllHeld(kO.consumeLeavesMoveStick() ? OO : null)
            }
            HO ? null === zO || void 0 === zO || zO() : BO && yO()
          })),
          HO = (0, OL.n)(`pressToContinue:${OO}`, (() => kO.blocksGameplay()));
        return {
          setArmed: OO => {
            kO.setArmed(OO)
          },
          dispose: () => {
            window.removeEventListener("keydown", LO, !0), window.removeEventListener("keyup", zO, !0), window.removeEventListener("blur", dO), BO(), HO()
          }
        }
      };
    var An = EO(9224),
      en = EO(5934),
      Sn = EO(5107),
      Mn = EO(11052);
    const Od = OO => {
        let {
          text: yO
        } = OO;
        return (0, xO.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: yO
        })
      },
      yd = OO => {
        let {
          label: yO,
          hint: EO,
          options: kO,
          value: zO,
          onChange: nO
        } = OO;
        const {
          t: dO
        } = (0, LO.B)();
        return (0, xO.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, xO.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, xO.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, xO.jsx)("div", {
                className: "SliderText",
                children: yO
              }), EO && (0, xO.jsx)("div", {
                className: "ControllerSettingsHint",
                children: EO
              })]
            }), (0, xO.jsx)(Sn.c, {
              options: kO.map((OO => ({
                label: "label" in OO ? OO.label : dO(OO.labelKey),
                value: OO.value
              }))),
              value: zO,
              onChange: OO => {
                nO(OO.value)
              }
            })]
          })
        })
      },
      Ed = OO => {
        let {
          settingKey: yO,
          label: EO,
          range: kO,
          format: LO
        } = OO;
        const zO = (0, VO.p)();
        return (0, xO.jsx)(An.i, {
          name: EO,
          min: kO.min,
          max: kO.max,
          step: kO.step,
          padStep: kO.step,
          initValue: zO[yO],
          format: LO,
          onChange: OO => {
            (0, VO.m)({
              [yO]: (0, Mn.C)(OO, kO)
            })
          }
        })
      };
    var kd = EO(11769),
      Ld = EO(11772);
    const zd = OO => OO instanceof DOMException && ("SecurityError" === OO.name || "NotAllowedError" === OO.name),
      nd = OO => {
        const [yO] = [...OO.controllers].sort(((OO, yO) => Ld.o[OO] - Ld.o[yO]));
        return Ld.l[yO]
      },
      dd = OO => {
        (0, kd.d)().allowPhoneMotion().catch((yO => {
          OO && zd(yO) ? OO() : console.warn("Could not enable the motion sensor", yO)
        }))
      },
      Bd = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Hd = OO => {
        let {
          status: yO
        } = OO;
        const {
          t: EO
        } = (0, LO.B)(), [kO, zO] = (0, TO.useState)(null), nO = `${yO.controllers.join(",")}|${yO.phoneMotion}`;
        (0, TO.useEffect)((() => {
          zO(null)
        }), [nO]);
        const dO = () => {
          (0, kd.d)().connectController().then((OO => {
            zO(OO > 0 ? "openFailed" : null)
          })).catch((OO => {
            zd(OO) ? zO("needsClick") : console.warn("Could not connect motion controller", OO)
          }))
        };
        if (yO.hidSupported) {
          let OO = EO("controller:settingsGyroConnectHint");
          return "needsClick" === kO ? OO = EO("controller:settingsGyroConnectNeedsClick") : "openFailed" === kO ? OO = EO("controller:settingsGyroOpenFailed") : yO.controllers.length > 0 && (OO = EO("controller:settingsGyroConnected", {
            name: nd(yO)
          })), (0, xO.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, xO.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, xO.jsx)("div", {
                className: "ControllerSettingsHint",
                children: OO
              }), (0, xO.jsx)(sn.d, {
                onClick: dO,
                children: EO("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === yO.phoneMotion) return (0, xO.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, xO.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === kO && (0, xO.jsx)("div", {
              className: "ControllerSettingsHint",
              children: EO("controller:settingsGyroAllowNeedsTap")
            }), (0, xO.jsx)(sn.d, {
              onClick: () => {
                dd((() => {
                  zO("needsTap")
                }))
              },
              children: EO("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const BO = Bd[yO.phoneMotion];
        return BO ? (0, xO.jsx)("div", {
          className: "ControllerSettingsHint",
          children: EO(BO)
        }) : null
      },
      Qd = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, VO.p)(), EO = (0, kd.e)(), kO = (0, tO.x)(), zO = !EO.hidSupported && EO.phoneSupported && !EO.padConnected, nO = (EO.hidSupported || EO.phoneSupported) && !zO, dO = (0, QO.i)("pause");
        return (0, xO.jsxs)(xO.Fragment, {
          children: [(0, xO.jsx)(Od, {
            text: OO("controller:settingsGyro")
          }), zO && (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsGyroPhoneNeedsController")
          }), !nO && !zO && (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO(EO.hidBlocked || EO.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), nO && (0, xO.jsx)(An.d, {
            label: OO(EO.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: yO.gyroAiming,
            onClick: OO => {
              var yO, EO;
              (0, VO.m)({
                gyroAiming: OO
              });
              const kO = null === (yO = null === (EO = navigator.userActivation) || void 0 === EO ? void 0 : EO.isActive) || void 0 === yO || yO;
              if (!OO || !kO) return;
              const LO = (0, kd.d)(),
                zO = LO.getStatus();
              zO.hidSupported ? LO.connectControllerIfNoneGranted().catch((OO => {
                console.warn("Motion controller picker unavailable", OO)
              })) : "needsPermission" === zO.phoneMotion && dd()
            },
            circleInfoText: OO(EO.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), nO && EO.hidSupported && (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsGyroSteamHint")
          }), nO && yO.gyroAiming && (0, xO.jsxs)(xO.Fragment, {
            children: [(0, xO.jsx)(Hd, {
              status: EO
            }), (0, xO.jsx)(Ed, {
              settingKey: "gyroSensitivity",
              label: OO("controller:settingsGyroSensitivity"),
              range: Mn.Y,
              format: Mn.R
            }), (0, xO.jsx)(yd, {
              label: OO("controller:settingsGyroActivation"),
              hint: "aiming" === yO.gyroActivation && (0, xO.jsx)(en.c, {
                text: OO("controller:settingsGyroAimingHint", {
                  button: en.e
                }),
                glyph: (0, QO.i)("use")
              }),
              options: Mn.X,
              value: yO.gyroActivation,
              onChange: OO => {
                (0, VO.m)({
                  gyroActivation: OO
                })
              }
            }), "button" === yO.gyroActivation && (0, xO.jsx)(yd, {
              label: OO("controller:settingsGyroButton"),
              hint: OO("controller:settingsGyroButtonHint"),
              options: Mn.x.filter((OO => OO !== dO || OO === yO.gyroButton)).map((OO => ({
                label: cL(kO, OO),
                value: OO
              }))),
              value: yO.gyroButton,
              onChange: OO => {
                (0, VO.m)({
                  gyroButton: OO
                })
              }
            })]
          })]
        })
      };
    var hd = EO(1986);
    const Vd = () => {
      const {
        t: OO
      } = (0, LO.B)(), yO = (0, VO.p)(), EO = (0, tO.x)();
      return (0, xO.jsxs)(xO.Fragment, {
        children: [(0, xO.jsx)(Od, {
          text: OO("controller:settingsAccessibility")
        }), (0, xO.jsx)(An.d, {
          label: OO("controller:settingsSwapConfirmBack"),
          checked: (0, QO.J)(yO.swapConfirmBack, EO),
          onClick: OO => {
            (0, VO.m)({
              swapConfirmBack: OO === (0, QO.J)(null, EO) ? null : OO
            }), hd.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: OO("controller:settingsSwapConfirmBackInfo")
        }), (0, xO.jsx)(yd, {
          label: OO("controller:settingsButtonRepeat"),
          hint: OO("controller:settingsButtonRepeatHint"),
          options: Mn.u,
          value: yO.buttonRepeat,
          onChange: OO => {
            (0, VO.m)({
              buttonRepeat: OO
            })
          }
        }), (0, xO.jsx)(yd, {
          label: OO("controller:settingsTapHoldTime"),
          hint: OO("controller:settingsTapHoldTimeHint"),
          options: Mn.sb,
          value: yO.tapHoldTime,
          onChange: OO => {
            (0, VO.m)({
              tapHoldTime: OO
            })
          }
        }), (0, xO.jsx)(yd, {
          label: OO("controller:settingsEmoteButton"),
          hint: OO("wheel" === yO.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Mn.L,
          value: yO.emoteButton,
          onChange: OO => {
            (0, VO.m)({
              emoteButton: OO
            })
          }
        }), (0, xO.jsx)(yd, {
          label: OO("controller:settingsAttackMode"),
          hint: OO("toggle" === yO.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Mn.s,
          value: yO.attackMode,
          onChange: OO => {
            (0, VO.m)({
              attackMode: OO
            })
          }
        }), (0, xO.jsx)(An.d, {
          label: OO("controller:settingsLargePointer"),
          checked: yO.largePointer,
          onClick: OO => {
            (0, VO.m)({
              largePointer: OO
            })
          },
          circleInfoText: OO("controller:settingsLargePointerInfo")
        })]
      })
    };
    var td = EO(11775);
    const gd = new class {
        constructor(OO) {
          this.router = OO, this.current = null
        }
        claim(OO, yO) {
          const EO = this.current;
          EO && (this.current = null, EO.release(), EO.onTakenOver());
          const kO = this.router.register({
              ...OO,
              name: "capture"
            }),
            LO = {
              release: kO,
              onTakenOver: yO
            };
          return this.current = LO, () => {
            this.current === LO && (this.current = null), kO()
          }
        }
      }(hO.e),
      wd = OO => {
        (0, TO.useEffect)((() => {
          if (!OO) return;
          const yO = OO();
          let EO = !1;
          const kO = () => {
              EO || (EO = !0, yO.onEnd())
            },
            LO = gd.claim({
              isActive: () => !EO,
              onFrame: OO => {
                yO.onFrame(OO, kO)
              }
            }, kO),
            zO = void 0 === yO.timeoutMs ? void 0 : window.setTimeout(kO, yO.timeoutMs),
            nO = OO => {
              "Escape" === OO.key && (OO.preventDefault(), OO.stopPropagation(), kO())
            };
          return window.addEventListener("keydown", nO, !0), () => {
            EO = !0, LO(), window.clearTimeout(zO), window.removeEventListener("keydown", nO, !0)
          }
        }), [OO])
      },
      bd = OO => {
        let {
          row: yO,
          capturing: EO,
          onCapture: kO,
          holdFillRef: zO,
          onRebind: nO,
          swapped: dO
        } = OO;
        const {
          t: BO
        } = (0, LO.B)();
        if ("fixed" === yO.kind) return (0, xO.jsx)(Zz.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, xO.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, xO.jsx)("div", {
              className: "ControlName",
              children: BO(yO.labelKey)
            }), (0, xO.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, xO.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, xO.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, xO.jsx)(FL, {
                    glyph: "move" === yO.stick ? (0, QO.t)() : (0, QO.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: HO
        } = yO, hO = (0, QO.i)(HO), VO = (0, QO.m)(HO), tO = hO !== VO && (0, QO.d)(HO, VO);
        return (0, xO.jsxs)(Zz.b, {
          level: 2,
          surface: "panel",
          className: qO()("ControlRow PadControlRow", {
            Capturing: EO
          }),
          children: [(0, xO.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, xO.jsx)("div", {
              className: "ControlName",
              children: BO(Mn.k[HO])
            }), (0, xO.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!EO && (0, xO.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, xO.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kO(HO)
                  },
                  children: (0, xO.jsx)(FL, {
                    glyph: hO
                  })
                }), tO && (0, xO.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: BO("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    nO(HO, VO)
                  },
                  children: (0, xO.jsx)(mn.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), EO && (0, xO.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, xO.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, xO.jsx)("span", {
                    children: BO("controller:settingsCapturePrompt")
                  }), (0, xO.jsx)("div", {
                    ref: zO,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, xO.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kO(null)
                  },
                  children: "\xd7"
                })]
              }), EO && (0, xO.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, xO.jsx)(en.c, {
                  text: BO((0, QO.d)(HO, (0, QO.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: en.e
                  }),
                  glyph: (0, QO.i)("menuBack")
                })
              })]
            })]
          }), dO.map((OO => (0, xO.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, xO.jsx)(en.c, {
              text: BO("controller:settingsSwapNotice", {
                action: BO(Mn.k[OO]),
                button: en.e
              }),
              glyph: (0, QO.i)(OO)
            })
          }, OO))), EO && (0, xO.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Mn.y}ms`
            }
          })]
        })
      },
      Dd = [],
      Ud = OO => {
        let {
          layoutSetting: yO
        } = OO;
        const {
          t: EO
        } = (0, LO.B)(), kO = (0, VO.p)();
        (0, tO.x)();
        const zO = (0, TO.useRef)(null),
          [nO, dO] = (0, TO.useState)(null),
          BO = (0, TO.useCallback)(((OO, yO) => {
            const EO = (0, VO.i)().bindings;
            (0, QO.D)(OO, yO);
            const kO = (0, QO.v)(EO, OO);
            dO(kO.length > 0 ? {
              action: OO,
              swapped: kO
            } : null)
          }), []),
          [HO, wO] = ((OO, yO) => {
            const [EO, kO] = (0, TO.useState)(null), LO = (0, TO.useMemo)((() => EO ? () => {
              const LO = (0, QO.i)("menuBack"),
                zO = new Mn.d(LO, (0, QO.i)("menuConfirm"), (OO => (0, QO.d)(EO, OO)));
              return {
                onFrame: (kO, nO) => {
                  var dO;
                  const BO = kO.frame.timestampMs,
                    HO = zO.update({
                      ...kO,
                      isDown: OO => (0, gO.H)(kO.frame.values, OO)
                    }, BO);
                  null === (dO = OO.current) || void 0 === dO || dO.style.setProperty("width", 100 * zO.getBindHoldProgress(BO) + "%"), HO && ("bind" === HO.kind ? (hO.e.consumeButton(HO.button), yO(EO, HO.button)) : hO.e.consumeButton(LO), nO())
                },
                onEnd: () => {
                  kO(null)
                },
                timeoutMs: Mn.y
              }
            } : null), [EO, OO, yO]);
            return wd(LO), [EO, kO]
          })(zO, BO),
          bO = OO => {
            OO && dO(null), wO(OO)
          };
        (0, TO.useEffect)((() => {
          if (!nO) return;
          const OO = window.setTimeout((() => {
            dO(null)
          }), Mn.qb);
          return () => {
            window.clearTimeout(OO)
          }
        }), [nO]);
        const DO = !kO.swapSticks && 0 === Object.keys(kO.bindings).length;
        return (0, xO.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, xO.jsx)("div", {
            className: "SliderText",
            children: EO("controller:settingsRemap")
          }), (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EO("controller:settingsRemapHint")
          }), (0, xO.jsx)(sn.N, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: DO,
            onClick: () => {
              bO(null), dO(null), (0, QO.F)()
            },
            children: EO("controller:settingsResetAll")
          }), yO, Mn.lb.map(((OO, yO) => (0, xO.jsx)(td.d, {
            title: EO(OO.titleKey),
            defaultOpen: 0 === yO,
            children: OO.rows.map((OO => (0, xO.jsx)(bd, {
              row: OO,
              capturing: "action" === OO.kind && OO.action === HO,
              onCapture: bO,
              holdFillRef: zO,
              onRebind: BO,
              swapped: "action" === OO.kind && (null === nO || void 0 === nO ? void 0 : nO.action) === OO.action ? nO.swapped : Dd
            }, "action" === OO.kind ? OO.action : OO.labelKey)))
          }, OO.titleKey)))]
        })
      },
      Rd = OO => {
        let {
          deadzone: yO,
          dotRef: EO,
          labelKey: kO
        } = OO;
        const {
          t: zO
        } = (0, LO.B)();
        return (0, xO.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, xO.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, xO.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * yO + "%",
                height: 100 * yO + "%"
              }
            }), (0, xO.jsx)("div", {
              ref: EO,
              className: "ControllerTesterDot"
            })]
          }), (0, xO.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: zO(kO)
          })]
        })
      },
      Kd = (OO, yO, EO, kO) => {
        var LO;
        OO && (OO.style.left = 50 + 50 * Math.max(-1, Math.min(1, yO.x)) + "%", OO.style.top = 50 + 50 * Math.max(-1, Math.min(1, yO.y)) + "%", null === (LO = OO.parentElement) || void 0 === LO || LO.classList.toggle("Active", kO || Math.hypot(yO.x, yO.y) > EO))
      },
      cd = OO => {
        const yO = {
            deadzone: OO.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          EO = {
            deadzone: OO.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return OO.swapSticks ? {
          left: EO,
          right: yO
        } : {
          left: yO,
          right: EO
        }
      },
      Fd = () => {
        const {
          t: OO
        } = (0, LO.B)(), yO = (() => {
          const [OO, yO] = (0, TO.useState)((() => nO.g.getActivePad()));
          return (0, bL.g)(nO.e, (() => {
            yO(nO.g.getActivePad())
          })), OO
        })(), EO = cd((0, VO.p)()), kO = (0, TO.useRef)(null), zO = (0, TO.useRef)(null), dO = (0, TO.useRef)([]), BO = (0, TO.useRef)(null), HO = (0, TO.useRef)(null), [tO, wO] = (OO => {
          const [yO, EO] = (0, TO.useState)(!1), kO = (0, TO.useMemo)((() => yO ? () => {
            const yO = (0, QO.i)("menuBack"),
              kO = new Mn.g;
            return {
              onFrame: (EO, LO) => {
                var zO;
                const nO = kO.update({
                  pressed: EO.wasPressed(yO),
                  held: EO.isHeld(yO)
                }, EO.frame.timestampMs);
                null === (zO = OO.current) || void 0 === zO || zO.style.setProperty("width", 100 * nO + "%"), nO >= 1 && (hO.e.consumeButton(yO), LO())
              },
              onEnd: () => {
                EO(!1)
              }
            }
          } : null), [yO, OO]);
          return wd(kO), [yO, EO]
        })(zO);
        (0, TO.useEffect)((() => {
          const OO = OO => {
            for (const EO of gO.S) {
              const yO = (0, gO.m)(EO),
                kO = dO.current[yO];
              if (!kO) continue;
              const LO = OO.values[yO];
              kO.classList.toggle("Pressed", LO >= gO.v), (0, gO.I)(yO) && kO.style.setProperty("--trigger-fill", `${Math.round(100*LO)}%`)
            }
            const yO = cd((0, VO.i)());
            Kd(BO.current, OO.leftStick, yO.left.deadzone, OO.values[(0, gO.m)("LS")] >= gO.v), Kd(HO.current, OO.rightStick, yO.right.deadzone, OO.values[(0, gO.m)("RS")] >= gO.v)
          };
          return yO || OO((0, gO.u)()), nO.g.onFrame(OO)
        }), [yO]), (0, TO.useEffect)((() => {
          yO || wO(!1)
        }), [yO, wO]), (0, TO.useEffect)((() => {
          var OO;
          tO && (null === (OO = kO.current) || void 0 === OO || OO.scrollIntoView({
            block: "nearest"
          }))
        }), [tO]);
        const bO = Mn.hb.find((OO => OO.value === (null === yO || void 0 === yO ? void 0 : yO.family)));
        return (0, xO.jsxs)("div", {
          ref: kO,
          className: qO()("SettingBox ControllerTester", {
            Testing: tO
          }),
          children: [(0, xO.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, xO.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [yO && (0, xO.jsx)("div", {
                children: OO("controller:settingsTesterFamily", {
                  family: bO ? OO(bO.labelKey) : yO.family
                })
              }), yO && (0, xO.jsx)("div", {
                className: "ControllerTesterPadId",
                children: yO.id
              }), !yO && (0, xO.jsx)("div", {
                children: OO("controller:settingsTesterNoPad")
              })]
            }), (yO || tO) && (0, xO.jsx)(sn.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                wO(!tO)
              },
              children: OO(tO ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), yO && !tO && (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsTesterHint")
          }), tO && (0, xO.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, xO.jsx)(en.c, {
              text: OO("controller:settingsTesterTesting", {
                button: en.e
              }),
              glyph: (0, QO.i)("menuBack")
            }), (0, xO.jsx)("div", {
              ref: zO,
              className: "ControllerTesterExitFill"
            })]
          }), (0, xO.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, xO.jsx)(Rd, {
              deadzone: EO.left.deadzone,
              dotRef: BO,
              labelKey: EO.left.labelKey
            }), (0, xO.jsx)("div", {
              className: "ControllerTesterButtons",
              children: gO.S.map((OO => {
                const EO = (0, gO.m)(OO);
                return (0, xO.jsx)(Zz.b, {
                  level: 2,
                  ref: OO => {
                    dO.current[EO] = OO
                  },
                  className: (0, gO.I)(EO) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, xO.jsx)(FL, {
                    glyph: OO,
                    family: null === yO || void 0 === yO ? void 0 : yO.family
                  })
                }, OO)
              }))
            }), (0, xO.jsx)(Rd, {
              deadzone: EO.right.deadzone,
              dotRef: HO,
              labelKey: EO.right.labelKey
            })]
          })]
        })
      },
      fd = (0, TO.memo)((function() {
        const {
          t: OO
        } = (0, LO.B)(), yO = (0, VO.p)(), [EO, kO] = (0, TO.useState)(!1);
        return (0, TO.useEffect)((() => {
          if (!EO) return;
          const OO = window.setTimeout((() => {
            kO(!1)
          }), Mn.qb);
          return () => {
            window.clearTimeout(OO)
          }
        }), [EO]), (0, xO.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, xO.jsx)(Od, {
            text: OO("controller:settingsLook")
          }), (0, xO.jsx)(Ed, {
            settingKey: "lookSensitivityX",
            label: OO("controller:settingsLookSensitivityX"),
            range: Mn.nb,
            format: Mn.V
          }), (0, xO.jsx)(Ed, {
            settingKey: "lookSensitivityY",
            label: OO("controller:settingsLookSensitivityY"),
            range: Mn.nb,
            format: Mn.V
          }), (0, xO.jsx)(Ed, {
            settingKey: "aimLookSensitivity",
            label: OO("controller:settingsAimLookSensitivity"),
            range: Mn.o,
            format: Mn.V
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsLookCurve"),
            hint: OO("controller:settingsLookCurveHint"),
            options: Mn.eb,
            value: yO.lookCurve,
            onChange: OO => {
              (0, VO.m)({
                lookCurve: OO
              })
            }
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsInvertLookX"),
            checked: yO.invertLookX,
            onClick: OO => {
              (0, VO.m)({
                invertLookX: OO
              })
            }
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsInvertLookY"),
            checked: yO.invertLookY,
            onClick: OO => {
              (0, VO.m)({
                invertLookY: OO
              })
            }
          }), (0, xO.jsx)(Ed, {
            settingKey: "lookDeadzone",
            label: OO("controller:settingsLookDeadzone"),
            range: Mn.H,
            format: Mn.P
          }), (0, xO.jsx)(Qd, {}), (0, xO.jsx)(Od, {
            text: OO("controller:settingsMovement")
          }), (0, xO.jsx)(Ed, {
            settingKey: "moveDeadzone",
            label: OO("controller:settingsMoveDeadzone"),
            range: Mn.H,
            format: Mn.P
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsAutoSprint"),
            checked: yO.autoSprint,
            onClick: OO => {
              (0, VO.m)({
                autoSprint: OO
              })
            },
            circleInfoText: OO("controller:settingsAutoSprintInfo")
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsSneak"),
            options: Mn.ob,
            value: yO.sneakMode,
            onChange: OO => {
              (0, VO.m)({
                sneakMode: OO
              })
            }
          }), (0, xO.jsx)(Od, {
            text: OO("controller:settingsButtons")
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsPromptFamily"),
            options: Mn.hb,
            value: yO.promptFamily,
            onChange: OO => {
              (0, VO.m)({
                promptFamily: OO
              })
            }
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsHideButtonHints"),
            checked: yO.hideButtonHints,
            onClick: OO => {
              (0, VO.m)({
                hideButtonHints: OO
              })
            }
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsVibration"),
            checked: yO.vibration,
            onClick: OO => {
              (0, VO.m)({
                vibration: OO
              }), OO && nL("preview")
            }
          }), (0, xO.jsx)(Ed, {
            settingKey: "cursorSpeed",
            label: OO("controller:settingsCursorSpeed"),
            range: Mn.E,
            format: Mn.V
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsCursorMagnetism"),
            checked: yO.cursorMagnetism,
            onClick: OO => {
              (0, VO.m)({
                cursorMagnetism: OO
              })
            }
          }), (0, xO.jsx)(An.d, {
            label: OO("controller:settingsMenuBackToCategories"),
            checked: yO.menuBackToCategories,
            onClick: OO => {
              (0, VO.m)({
                menuBackToCategories: OO
              })
            }
          }), (0, xO.jsx)(Ud, {
            layoutSetting: (0, xO.jsxs)(xO.Fragment, {
              children: [QO.e.map((EO => (0, xO.jsx)(An.d, {
                label: OO(Mn.bb[EO]),
                checked: (0, QO.A)(EO, yO),
                onClick: OO => {
                  kO(!(0, QO.N)(EO, OO))
                }
              }, EO))), EO && (0, xO.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: OO("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, xO.jsx)(Vd, {}), (0, xO.jsx)(Od, {
            text: OO("controller:settingsAlternatives")
          }), (0, xO.jsx)("div", {
            className: "ControllerSettingsHint",
            children: OO("controller:settingsAlternativesHint")
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsMenuNavigation"),
            hint: OO("controller:settingsMenuNavigationHint"),
            options: Mn.gb,
            value: yO.menuNavigation,
            onChange: OO => {
              (0, VO.m)({
                menuNavigation: OO
              })
            }
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsInventoryNavigation"),
            hint: OO("controller:settingsInventoryNavigationHint"),
            options: Mn.Z,
            value: yO.inventoryNavigation,
            onChange: OO => {
              (0, VO.m)({
                inventoryNavigation: OO
              })
            }
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsQuickChat"),
            hint: OO("controller:settingsQuickChatHint"),
            options: Mn.jb,
            value: yO.quickChat,
            onChange: OO => {
              (0, VO.m)({
                quickChat: OO
              })
            }
          }), (0, xO.jsx)(yd, {
            label: OO("controller:settingsLeaderboardButton"),
            hint: OO("controller:settingsLeaderboardButtonHint"),
            options: Mn.db,
            value: yO.leaderboardButton,
            onChange: OO => {
              (0, VO.m)({
                leaderboardButton: OO
              })
            }
          }), (0, xO.jsx)(Od, {
            text: OO("controller:settingsTester")
          }), (0, xO.jsx)(Fd, {})]
        })
      }));
    (0, LO.d)(kO);
    for (const pd of (0, zO.s)()) pd.connected ? nO.g.handleConnectionEvent(pd) : nO.g.handleDisconnectionEvent(pd);
    const Gd = () => null !== nO.g.getActivePad(),
      Zd = () => LE.getState(),
      vd = () => LE.isSteppingSlots(),
      Jd = (OO, yO) => {
        const EO = Mk.getFocused();
        Mk.isActive() && EO && OO.contains(EO) && Mk.setFocus(yO, {
          scroll: !1
        })
      }
  },
  11010: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      f: () => HO
    });
    var kO = EO(1735),
      LO = EO(1726);
    const zO = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      nO = "28de",
      dO = new Set(["1205"]),
      BO = (OO, yO) => {
        const EO = (0, kO.b)(OO);
        if ((null === EO || void 0 === EO ? void 0 : EO.vendor) === nO) return dO.has(EO.product) ? "steamdeck" : "xbox";
        if (EO && zO[EO.vendor]) return zO[EO.vendor];
        if ((0, LO.e)(OO)) return "nintendo";
        const BO = `${OO} ${null!==yO&&void 0!==yO?yO:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(BO) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(BO) ? "nintendo" : /steam deck/.test(BO) ? "steamdeck" : "xbox"
      },
      HO = OO => {
        var yO;
        return (null === (yO = (0, kO.b)(OO)) || void 0 === yO ? void 0 : yO.vendor) === nO
      }
  },
  11062: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO,
      h: () => dO
    });
    var kO = EO(11004);
    const LO = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      zO = new Set(["capture", "gameplay"]),
      nO = ["Up", "Down", "Left", "Right"],
      dO = OO => nO.includes(OO),
      BO = .25;
    const HO = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(kO.R).fill(!1), this.previousHeld = new Array(kO.R).fill(!1), this.consumedButtons = new Array(kO.R).fill(!1), this.suppressedReleases = new Array(kO.R).fill(!1), this.wakeOwned = new Array(kO.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, kO.u)()
      }
      register(OO) {
        return this.consumers.has(OO.name) && console.warn(`Controller consumer "${OO.name}" registered twice; the newer one replaces it.`), this.consumers.set(OO.name, OO), () => {
          var yO;
          this.consumers.get(OO.name) === OO && (this.activeName === OO.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (yO = this.peek) || void 0 === yO ? void 0 : yO.over) === OO.name && (this.peek = null), this.consumers.delete(OO.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(OO) {
        return this.held[(0, kO.m)(OO)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(kO.R).fill(!1), this.previousHeld = new Array(kO.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, kO.u)()
      }
      dispatch(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = OO, this.previousHeld = this.held, this.held = (0, kO.q)(OO.values, this.previousHeld);
        for (let zO = 0; zO < kO.R; zO++) this.suppressedReleases[zO] = !this.held[zO] && this.consumedButtons[zO], this.held[zO] || (this.consumedButtons[zO] = !1), this.wakeOwned[zO] && (this.held[zO] ? (this.consumedButtons[zO] = !0, this.wakeOwned[zO] = !1) : OO.values[zO] < kO.P && (this.wakeOwned[zO] = !1));
        Math.hypot(OO.leftStick.x, OO.leftStick.y) < BO && (this.leftStickConsumed = !1), Math.hypot(OO.rightStick.x, OO.rightStick.y) < BO && (this.rightStickConsumed = !1);
        const LO = this.pickActive();
        if ((null === LO || void 0 === LO ? void 0 : LO.name) !== this.activeName) {
          var nO, dO, HO, QO, hO, VO;
          const OO = this.activeName,
            yO = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            EO = null !== (nO = null === LO || void 0 === LO || null === (dO = LO.peek) || void 0 === dO ? void 0 : dO.call(LO)) && void 0 !== nO ? nO : null,
            zO = null === OO && !!EO && !(null === (HO = this.consumers.get(EO.over)) || void 0 === HO || !HO.onPeekFrame),
            BO = EO && (EO.over === OO || zO) ? EO : null,
            tO = null !== this.peek && this.peek.over === (null === LO || void 0 === LO ? void 0 : LO.name) ? this.peek : null;
          this.deactivateCurrent(null !== BO, null !== tO), this.activeName = null !== (QO = null === LO || void 0 === LO ? void 0 : LO.name) && void 0 !== QO ? QO : null, null === OO || this.handOffPending || this.consumeAllHeld();
          const gO = null === (hO = null !== BO && void 0 !== BO ? BO : tO) || void 0 === hO ? void 0 : hO.stick;
          "left" === gO && yO.left ? this.leftStickConsumed = !1 : "right" === gO && yO.right && (this.rightStickConsumed = !1), this.peek = BO, LO || null === OO ? LO && (null === (VO = this.idleResume) || void 0 === VO ? void 0 : VO.name) === LO.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: OO,
            left: yO.left && this.leftStickConsumed,
            right: yO.right && this.rightStickConsumed
          }, LO && (this.idleResume = null);
          for (let LO = 0; LO < kO.R; LO++) this.previousHeld[LO] && !this.held[LO] && (this.suppressedReleases[LO] = !0)
        }
        var tO, gO;
        (this.handOffPending = !1, LO) && (EO && !zO.has(LO.name) && this.consumeWakePress(LO), LO.onFrame(this.buildInput(OO, yO, EO)), this.peek && (null === (tO = this.consumers.get(this.peek.over)) || void 0 === tO || null === (gO = tO.onPeekFrame) || void 0 === gO || gO.call(tO, this.buildInput(OO, yO, !1, this.peek.stick))))
      }
      consumeWakePress(OO) {
        for (let LO = 0; LO < kO.R; LO++) {
          var yO, EO;
          const zO = kO.S[LO];
          (null !== (yO = null === (EO = OO.wakePressActs) || void 0 === EO ? void 0 : EO.call(OO, zO)) && void 0 !== yO ? yO : nO.includes(zO)) || (this.held[LO] ? this.consumedButtons[LO] = !0 : this.lastFrame.values[LO] >= kO.M && (this.wakeOwned[LO] = !0))
        }
      }
      pickActive() {
        for (const OO of LO) {
          const yO = this.consumers.get(OO);
          if (yO && yO.isActive()) return yO
        }
        return null
      }
      deactivateCurrent() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var EO, kO, LO, zO;
        this.activeName && (null === (EO = this.consumers.get(this.activeName)) || void 0 === EO || null === (kO = EO.onDeactivate) || void 0 === kO || kO.call(EO, OO));
        this.peek && !yO && (null === (LO = this.consumers.get(this.peek.over)) || void 0 === LO || null === (zO = LO.onDeactivate) || void 0 === zO || zO.call(LO, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let LO = 0; LO < kO.R; LO++) this.held[LO] && (this.consumedButtons[LO] = !0);
        const {
          leftStick: yO,
          rightStick: EO
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== OO && (this.leftStickConsumed || Math.hypot(yO.x, yO.y) >= BO), this.rightStickConsumed = "right" !== OO && (this.rightStickConsumed || Math.hypot(EO.x, EO.y) >= BO)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(OO) {
        const yO = (0, kO.m)(OO);
        this.held[yO] && (this.consumedButtons[yO] = !0)
      }
      buildInput(OO, yO, EO, LO) {
        const zO = this.held,
          nO = this.previousHeld,
          dO = LO ? new Array(kO.R).fill(!0) : [...this.consumedButtons],
          BO = LO ? dO : [...this.suppressedReleases],
          HO = !this.leftStickConsumed && (!LO || "left" === LO),
          QO = !this.rightStickConsumed && (!LO || "right" === LO);
        return {
          frame: OO,
          dtMs: yO,
          isHeld: OO => {
            const yO = (0, kO.m)(OO);
            return zO[yO] && !dO[yO]
          },
          wasPressed: OO => {
            const yO = (0, kO.m)(OO);
            return zO[yO] && !nO[yO] && !dO[yO]
          },
          wasReleased: OO => {
            const yO = (0, kO.m)(OO);
            return !zO[yO] && nO[yO] && !BO[yO]
          },
          value: yO => {
            const EO = (0, kO.m)(yO);
            return dO[EO] ? 0 : OO.values[EO]
          },
          leftStick: HO ? OO.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: QO ? OO.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: EO
        }
      }
    }
  },
  11038: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO.d,
      g: () => VO.h,
      i: () => JO,
      l: () => pO,
      m: () => mO,
      p: () => jO
    });
    var kO = EO(58),
      LO = EO(993),
      zO = EO(24),
      nO = EO(1759),
      dO = EO(32),
      BO = EO(11046),
      HO = EO(11004),
      QO = EO(11033),
      hO = EO(10999),
      VO = EO(2428),
      tO = EO(11052);
    const gO = {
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
      wO = "controllerSettings",
      bO = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      DO = ["auto", ...BO.d],
      UO = OO => yO => "number" === typeof yO && Number.isFinite(yO) ? (0, tO.C)(yO, OO) : void 0,
      RO = OO => "boolean" === typeof OO ? OO : void 0,
      KO = OO => yO => (0, LO.f)(OO, yO) ? yO : void 0,
      cO = {
        lookSensitivityX: UO(tO.nb),
        lookSensitivityY: UO(tO.nb),
        aimLookSensitivity: UO(tO.o),
        invertLookX: RO,
        invertLookY: RO,
        lookCurve: KO(HO.K),
        lookDeadzone: UO(tO.H),
        moveDeadzone: UO(tO.H),
        swapSticks: RO,
        autoSprint: RO,
        sneakMode: KO(["toggle", "hold"]),
        tapHoldTime: KO(["short", "medium", "long"]),
        attackMode: KO(["hold", "toggle"]),
        promptFamily: KO(DO),
        hideButtonHints: RO,
        vibration: RO,
        cursorSpeed: UO(tO.E),
        cursorMagnetism: RO,
        buttonRepeat: KO(HO.n),
        largePointer: RO,
        menuBackToCategories: RO,
        swapConfirmBack: RO,
        menuNavigation: KO(["hybrid", "focus", "cursor"]),
        inventoryNavigation: KO(["hybrid", "slot", "cursor"]),
        quickChat: KO(["wheel", "off"]),
        leaderboardButton: KO(["shop", "leaderboard"]),
        gyroAiming: RO,
        gyroSensitivity: UO(tO.Y),
        gyroActivation: KO(["always", "aiming", "button"]),
        gyroButton: KO(HO.S),
        emoteButton: KO(["tapHold", "wheel"])
      },
      FO = [{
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
      fO = OO => {
        const yO = {};
        if ("object" !== typeof OO || null === OO) return yO;
        for (const [EO, kO] of Object.entries(OO)) Object.prototype.hasOwnProperty.call(QO.h, EO) && (0, LO.f)(HO.S, kO) && (yO[EO] = kO);
        return yO
      },
      GO = OO => {
        const yO = {};
        for (const EO of Object.keys(gO))("bindings" === EO ? Object.keys(OO.bindings).length > 0 : OO[EO] !== gO[EO]) && (yO[EO] = OO[EO]);
        0 !== Object.keys(yO).length ? dO.i.setItem(wO, yO) : dO.i.removeItem(wO)
      };
    let ZO = (() => {
        const OO = dO.i.getItem(wO),
          yO = (OO => {
            const yO = "object" === typeof OO && null !== OO ? OO : {},
              EO = {
                ...gO,
                bindings: fO(yO.bindings)
              };
            for (const LO of Object.keys(cO)) {
              const OO = cO[LO](yO[LO]);
              void 0 !== OO && (EO[LO] = OO)
            }
            const kO = Object.keys(yO).filter((OO => !!Object.prototype.hasOwnProperty.call(gO, OO) && ("bindings" === OO ? "object" !== typeof yO.bindings || null === yO.bindings || Object.keys(yO.bindings).length !== Object.keys(EO.bindings).length : EO[OO] !== yO[OO])));
            return kO.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${kO.join(", ")}`), EO
          })(OO);
        return null !== OO && void 0 !== OO && GO(yO), yO
      })(),
      vO = {
        ...ZO,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const OO = {},
            yO = new URLSearchParams(window.location.search);
          for (const {
              param: EO,
              key: kO
            }
            of FO) {
            const LO = cO[kO](yO.get(EO));
            void 0 !== LO && (OO[kO] = LO)
          }
          return OO
        })()
      };
    const JO = () => vO,
      pO = () => {
        var OO, yO;
        const EO = JO().promptFamily;
        return "auto" !== EO ? EO : null !== (OO = null === (yO = hO.g.getActivePad()) || void 0 === yO ? void 0 : yO.family) && void 0 !== OO ? OO : "xbox"
      },
      mO = OO => {
        const yO = vO;
        ZO = {
          ...ZO,
          ...OO
        }, GO(ZO), vO = {
          ...vO,
          ...OO
        }, (OO => {
          zO.l.Bh(VO.h, vO), bO.some((yO => OO[yO] !== vO[yO])) && zO.l.Bh(VO.d, vO)
        })(yO)
      },
      jO = () => {
        const [OO, yO] = (0, kO.useState)(vO);
        return (0, nO.g)(VO.h, yO), OO
      }
  },
  11512: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      LO = OO => kO.has(OO)
  },
  10999: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO.c,
      g: () => bO
    });
    var kO = EO(11004),
      LO = EO(11010);
    const zO = .1,
      nO = .3;
    class dO {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(OO, yO) {
        const EO = null === this.lastMs ? 0 : Math.min(Math.max(0, yO - this.lastMs), 100);
        this.lastMs = yO;
        const kO = Math.hypot(OO.x, OO.y);
        if (kO >= nO) return this.anchor = null, void(this.returning = !0);
        kO >= zO || (this.returning = !1);
        const LO = this.anchor;
        if (!LO || Math.hypot(OO.x - LO.x, OO.y - LO.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: OO.x,
          y: OO.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += EO, this.steadyMs < 1e3) return;
        const dO = Math.max(kO, Math.hypot(LO.x, LO.y));
        dO < zO ? this.deadzone = 0 : this.returning && (this.deadzone = dO + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(OO) {
        return Math.hypot(OO.x, OO.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : OO
      }
    }
    var BO = EO(11014),
      HO = EO(1719),
      QO = EO(1726),
      hO = EO(11020),
      VO = EO(2428);
    const tO = nO,
      gO = OO => {
        const yO = new Array(kO.R).fill(0);
        for (let EO = 0; EO < kO.R && EO < OO.buttons.length; EO++) {
          const LO = OO.buttons[EO];
          yO[EO] = LO.pressed && !(0, kO.I)(EO) ? Math.max(LO.value, kO.v) : LO.value
        }
        return yO
      },
      wO = (OO, yO) => {
        var EO, kO;
        return {
          x: null !== (EO = OO.axes[yO]) && void 0 !== EO ? EO : 0,
          y: null !== (kO = OO.axes[yO + 1]) && void 0 !== kO ? kO : 0
        }
      };
    const bO = new class {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BO.e;
        this.readGamepads = OO, this.requireTrustedPads = yO, this.nativeReader = EO, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = OO => {
          OO.isTrusted && this.trustedIndices.add(OO.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = OO => {
          this.trustedIndices.delete(OO.gamepad.index)
        }, this.xh = OO => {
          if (this.rafId = 0, !this.running) return;
          const yO = 0 === this.lastTimestampMs ? 16 : Math.min(100, OO - this.lastTimestampMs);
          this.lastTimestampMs = OO;
          try {
            this.poll(OO, yO)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.xh))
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
      onFrame(OO) {
        return this.frameListeners.add(OO), () => {
          this.frameListeners.delete(OO)
        }
      }
      onActivePadChanged(OO) {
        return this.connectionListeners.add(OO), () => {
          this.connectionListeners.delete(OO)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(OO) {
        return this.connectedListeners.add(OO), () => {
          this.connectedListeners.delete(OO)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const OO = this.readPads()[this.activeInfo.index],
          yO = OO ? this.readPad(OO) : null;
        return yO && yO.id === this.activeInfo.id ? OO : null
      }
      poll(OO, yO) {
        var EO, LO;
        const zO = this.readPads();
        let nO = null,
          BO = !1;
        const HO = [],
          QO = Math.max(zO.length, this.slots.length);
        for (let RO = 0; RO < QO; RO++) {
          var hO;
          const yO = RO < zO.length ? zO[RO] : null,
            EO = yO ? this.readPad(yO) : null;
          if (!EO || !EO.connected || !this.isUsable(EO)) {
            this.slots[RO] = null;
            continue
          }
          let LO = this.slots[RO];
          LO && LO.id === EO.id || (LO = {
            id: EO.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new dO,
            rightRest: new dO
          }, this.slots[RO] = LO);
          const QO = wO(EO, 0),
            VO = wO(EO, 2);
          !LO.leftSettled && Math.hypot(QO.x, QO.y) < tO && (LO.leftSettled = !0), !LO.rightSettled && Math.hypot(VO.x, VO.y) < tO && (LO.rightSettled = !0), LO.leftRest.observe(QO, OO), LO.rightRest.observe(VO, OO);
          const bO = gO(EO),
            DO = (0, kO.q)(bO, LO.held),
            UO = LO.held,
            KO = DO.map(((OO, yO) => OO && !UO[yO]));
          LO.held = DO;
          const cO = {
            pad: EO,
            slot: LO,
            values: bO
          };
          RO === (null === (hO = this.activeInfo) || void 0 === hO ? void 0 : hO.index) && EO.id === this.activeInfo.id ? (nO = cO, BO = KO.includes(!0)) : KO.includes(!0) && HO.push({
            polled: cO,
            rose: KO
          })
        }
        const VO = this.slots.some((OO => null !== OO));
        if (VO !== this.anyPadConnected) {
          this.anyPadConnected = VO;
          for (const OO of this.connectedListeners) OO()
        }
        const bO = null !== (EO = null === (LO = nO) || void 0 === LO ? void 0 : LO.slot.held) && void 0 !== EO ? EO : [],
          DO = BO ? void 0 : HO.find((OO => {
            let {
              rose: yO
            } = OO;
            return yO.some(((OO, yO) => OO && !bO[yO]))
          }));
        if (DO ? (nO = DO.polled, this.setActive(DO.polled.pad)) : this.activeInfo && !nO && this.setActive(null), !nO || !this.activeInfo) return;
        const UO = ((OO, yO) => {
          let {
            pad: EO,
            slot: LO,
            values: zO
          } = OO;
          const nO = (0, kO.u)(yO);
          return nO.values = zO, LO.leftSettled && (nO.leftStick = LO.leftRest.apply(wO(EO, 0))), LO.rightSettled && (nO.rightStick = LO.rightRest.apply(wO(EO, 2))), nO
        })(nO, OO);
        for (const kO of this.frameListeners) kO(UO, yO, this.activeInfo)
      }
      readPad(OO) {
        const yO = this.readSnapshot(OO);
        return yO && (0, QO.i)(yO) ? (0, hO.b)(yO) : yO
      }
      readSnapshot(OO) {
        if (this.nativeReader) try {
          return this.nativeReader(OO)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, BO.l)(OO)
      }
      isUsable(OO) {
        return !(0, HO.e)(OO.id) && ("standard" !== OO.mapping ? (this.warnedNonStandardIds.has(OO.id) || (this.warnedNonStandardIds.add(OO.id), console.warn(`Controller "${OO.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(OO.index))
      }
      setActive(OO) {
        this.activeInfo = OO ? {
          index: OO.index,
          id: OO.id,
          family: (0, LO.e)(OO.id, OO.vendorName)
        } : null;
        for (const yO of this.connectionListeners) yO(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (OO) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", OO)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.xh))
      }
    }(BO.i, !0);
    bO.listenForConnections()
  },
  11525: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO
    });
    const kO = {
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
  11638: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      g: () => dO
    });
    var kO = EO(24),
      LO = EO(11628);
    let zO = !1;
    const nO = () => zO,
      dO = OO => {
        OO !== zO && (zO = OO, kO.l.Bh(LO.n, zO))
      }
  },
  11632: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      h: () => BO
    });
    var kO = EO(24),
      LO = EO(11628);
    let zO = null,
      nO = 0;
    const dO = () => zO,
      BO = OO => {
        null === OO && null === zO || (zO = null === OO ? null : {
          id: ++nO,
          holdMs: OO
        }, kO.l.Bh(LO.p, zO))
      }
  },
  11647: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => dO
    });
    var kO = EO(24),
      LO = EO(11628);
    let zO = !1;
    const nO = () => zO,
      dO = OO => {
        OO !== zO && (zO = OO, kO.l.Bh(LO.r, zO))
      }
  },
  11745: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      f: () => dO
    });
    var kO = EO(24),
      LO = EO(11628);
    let zO = !1;
    const nO = () => zO,
      dO = OO => {
        OO !== zO && (zO = OO, kO.l.Bh(LO.v, zO))
      }
  },
  11577: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    class kO {
      constructor() {
        this.downAtMs = null
      }
      update(OO, yO, EO, kO) {
        if (OO) return this.downAtMs = EO, null;
        if (null === this.downAtMs) return null;
        const LO = EO - this.downAtMs >= kO;
        return yO ? LO ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, LO ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  11075: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      e: () => VO,
      g: () => dO,
      h: () => RO,
      k: () => UO
    });
    var kO = EO(32),
      LO = EO(11046),
      zO = EO(11004);
    const nO = (() => {
        try {
          return EO(11084)
        } catch {
          return null
        }
      })(),
      dO = [...zO.S, "LeftStick", "RightStick"],
      BO = new Map,
      HO = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      QO = (new Set(Object.values(HO)), {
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
      hO = (OO, yO) => {
        var EO, kO;
        return null !== (EO = null === (kO = QO[HO[OO]]) || void 0 === kO ? void 0 : kO[yO]) && void 0 !== EO ? EO : 1
      },
      VO = (OO, yO) => {
        const EO = `./${HO[OO]}/${yO}.svg`;
        let kO = BO.get(EO);
        return void 0 === kO && (kO = nO ? nO(EO) : "", BO.set(EO, kO)), kO
      },
      tO = new Set,
      gO = [],
      wO = OO => {
        if (!tO.has(OO)) {
          tO.add(OO);
          for (const yO of dO) {
            const EO = VO(OO, yO);
            if (EO) {
              const OO = new Image;
              OO.crossOrigin = "anonymous", OO.src = EO, gO.push(OO)
            }
          }
        }
      },
      bO = "controllerGlyphFamily";
    let DO = null;
    const UO = OO => {
        OO !== DO && (DO = OO, kO.i.setItem(bO, OO), wO(OO))
      },
      RO = () => {
        const OO = kO.i.getItem(bO);
        (0, LO.h)(OO) && OO !== DO && (DO = OO, wO(OO))
      }
  },
  11769: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => qO,
      e: () => xO
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(1759),
      nO = EO(11026),
      dO = EO(10999),
      BO = EO(11062),
      HO = EO(11038);
    const QO = {
        x: 0,
        y: 0,
        z: 0
      },
      hO = Math.PI / 180,
      VO = OO => Math.hypot(OO.x, OO.y, OO.z),
      tO = (OO, yO) => ({
        x: OO.x * yO,
        y: OO.y * yO,
        z: OO.z * yO
      }),
      gO = (OO, yO) => ({
        x: OO.x + yO.x,
        y: OO.y + yO.y,
        z: OO.z + yO.z
      }),
      wO = (OO, yO) => ({
        x: OO.x - yO.x,
        y: OO.y - yO.y,
        z: OO.z - yO.z
      }),
      bO = OO => {
        const yO = VO(OO);
        return 0 === yO ? QO : tO(OO, 1 / yO)
      },
      DO = OO => ({
        min: {
          ...OO
        },
        max: {
          ...OO
        }
      }),
      UO = (OO, yO) => ({
        min: {
          x: Math.min(OO.min.x, yO.x),
          y: Math.min(OO.min.y, yO.y),
          z: Math.min(OO.min.z, yO.z)
        },
        max: {
          x: Math.max(OO.max.x, yO.x),
          y: Math.max(OO.max.y, yO.y),
          z: Math.max(OO.max.z, yO.z)
        }
      }),
      RO = (OO, yO) => OO.max.x - OO.min.x <= yO && OO.max.y - OO.min.y <= yO && OO.max.z - OO.min.z <= yO;
    class KO {
      constructor() {
        this.bias = QO, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = QO, this.windowSec = 0
      }
      update(OO) {
        const yO = this.gyroRange ? UO(this.gyroRange, OO.gyro) : DO(OO.gyro),
          EO = OO.accel ? this.accelRange ? UO(this.accelRange, OO.accel) : DO(OO.accel) : null;
        if (!RO(yO, 1) || EO && !RO(EO, .01)) return void this.restartWindow(OO);
        if (this.gyroRange = yO, this.accelRange = EO, this.sum = gO(this.sum, tO(OO.gyro, OO.dtSec)), this.windowSec += OO.dtSec, this.windowSec < 1) return;
        const kO = tO(this.sum, 1 / this.windowSec);
        if (VO(kO) > 5) return;
        const LO = wO(kO, this.bias);
        let zO = 0;
        !this.calibrated || this.windowSec >= 3 ? zO = 1 : VO(LO) <= 1 && (zO = Math.min(1, OO.dtSec / 1)), this.bias = gO(this.bias, tO(LO, zO)), this.calibrated = this.calibrated || zO > 0
      }
      correct(OO) {
        return wO(OO, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = QO, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = QO, this.windowSec = 0
      }
      restartWindow(OO) {
        this.gyroRange = DO(OO.gyro), this.accelRange = OO.accel ? DO(OO.accel) : null, this.sum = QO, this.windowSec = 0
      }
    }
    class cO {
      constructor() {
        this.down = null
      }
      update(OO, yO, EO) {
        const kO = bO(tO(yO, -1));
        if (!this.down) return this.down = kO, kO;
        const LO = tO(OO, hO * EO),
          zO = this.down,
          nO = {
            x: zO.x - (LO.y * zO.z - LO.z * zO.y),
            y: zO.y - (LO.z * zO.x - LO.x * zO.z),
            z: zO.z - (LO.x * zO.y - LO.y * zO.x)
          },
          dO = 0 === VO(kO) ? 0 : Math.min(1, EO / .25);
        var BO, HO;
        return this.down = bO((HO = dO, gO(BO = nO, tO(wO(kO, BO), HO)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class FO {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(OO, yO, EO) {
        const kO = Math.hypot(OO, yO),
          LO = Math.max(0, Math.min(1, (kO - 2) / 2)),
          zO = {
            yaw: OO * (1 - LO),
            pitch: yO * (1 - LO),
            dtSec: EO
          };
        for (this.entries.push(zO), this.windowSec += EO; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let nO = 0,
          dO = 0;
        for (const HO of this.entries) nO += HO.yaw * HO.dtSec, dO += HO.pitch * HO.dtSec;
        const BO = this.windowSec > 0 ? {
          yaw: nO / this.windowSec,
          pitch: dO / this.windowSec
        } : {
          yaw: zO.yaw,
          pitch: zO.pitch
        };
        return {
          yaw: OO * LO + BO.yaw,
          pitch: yO * LO + BO.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class fO {
      constructor() {
        this.calibrator = new KO, this.gravity = new cO, this.smoother = new FO
      }
      process(OO, yO, EO) {
        const kO = Math.max(0, Math.min(.05, yO));
        this.calibrator.update({
          ...OO,
          dtSec: kO
        });
        const LO = this.calibrator.correct(OO.gyro);
        let zO = LO.y;
        "player" === EO && OO.accel && (zO = ((OO, yO) => {
          const EO = OO.y * yO.y + OO.z * yO.z;
          return -Math.sign(EO) * Math.min(1.41 * Math.abs(EO), Math.hypot(OO.y, OO.z))
        })(LO, this.gravity.update(LO, OO.accel, kO)));
        const nO = this.smoother.apply(zO, LO.x, kO),
          dO = ((OO, yO) => {
            const EO = Math.hypot(OO, yO);
            if (EO >= 1) return {
              yaw: OO,
              pitch: yO
            };
            const kO = EO / 1;
            return {
              yaw: OO * kO,
              pitch: yO * kO
            }
          })(nO.yaw, nO.pitch);
        return {
          yawDeg: dO.yaw * kO,
          pitchDeg: dO.pitch * kO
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
    const GO = (OO, yO) => {
      var EO, kO, LO;
      const zO = yO * hO,
        nO = null !== (EO = OO.beta) && void 0 !== EO ? EO : 0,
        dO = null !== (kO = OO.gamma) && void 0 !== kO ? kO : 0;
      return {
        x: nO * Math.cos(zO) - dO * Math.sin(zO),
        y: nO * Math.sin(zO) + dO * Math.cos(zO),
        z: null !== (LO = OO.alpha) && void 0 !== LO ? LO : 0
      }
    };
    var ZO = EO(11772);
    class vO {
      constructor(OO, yO, EO) {
        this.hid = OO, this.sink = yO, this.onControllersChanged = EO, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = OO => {
          this.openController(OO.device).catch((OO => {
            console.warn("Could not open motion controller", OO)
          }))
        }, this.onDisconnect = OO => {
          this.opening.has(OO.device) && this.disconnectedWhileOpening.add(OO.device);
          const yO = this.controllers.get(OO.device);
          yO && (this.forget(yO), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const OO = await this.hid.getDevices();
        for (const yO of OO) await this.openController(yO).catch((OO => {
          console.warn("Could not open motion controller", OO)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const OO of [...this.controllers.values()]) this.forget(OO);
        this.onControllersChanged()
      }
      async request() {
        const OO = await this.hid.requestDevice({
          filters: ZO.k
        });
        let yO = 0;
        for (const EO of OO) await this.openController(EO).catch((OO => {
          console.warn("Could not open motion controller", OO), yO++
        }));
        return yO
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((OO => null !== (0, ZO.h)(OO.vendorId, OO.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((OO => OO.kind))
      }
      forget(OO) {
        OO.device.removeEventListener("inputreport", OO.onReport), this.controllers.get(OO.device) === OO && this.controllers.delete(OO.device)
      }
      async openController(OO) {
        const yO = (0, ZO.h)(OO.vendorId, OO.productId);
        if (!yO || !this.running || this.controllers.has(OO) || this.opening.has(OO)) return;
        this.opening.add(OO);
        let EO = !1;
        try {
          OO.opened || await OO.open()
        } finally {
          this.opening.delete(OO), EO = this.disconnectedWhileOpening.delete(OO)
        }
        if (EO) return void OO.close().catch((OO => {
          console.debug("Could not close an unplugged motion controller", OO)
        }));
        if (!this.running) return;
        const kO = {
          device: OO,
          kind: yO,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: OO => {
            this.onReport(kO, OO)
          }
        };
        this.controllers.set(OO, kO), OO.addEventListener("inputreport", kO.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(kO)
        } catch (LO) {
          console.warn(`Could not turn on motion for ${yO}`, LO), this.controllers.get(OO) === kO && (this.forget(kO), this.onControllersChanged())
        }
      }
      async enableMotion(OO) {
        let {
          device: yO,
          kind: EO
        } = OO;
        if ((0, ZO.i)(EO))
          for (const kO of ZO.v[EO]) await yO.receiveFeatureReport(kO).catch((OO => {
            console.debug(`Motion controller feature report ${kO} unavailable`, OO)
          }));
        else
          for (let kO = 0; kO < 2; kO++)
            for (const {
                subcommand: OO,
                args: EO
              }
              of ZO.z) await yO.sendReport(ZO.B, (0, ZO.e)(this.switchPacketCounter++, OO, EO)), await new Promise((OO => {
              setTimeout(OO, 60)
            }))
      }
      onReport(OO, yO) {
        const EO = (0, ZO.r)(OO.kind, yO.reportId, yO.data, OO.device.productId);
        if (!EO) return;
        const kO = null === OO.lastEventMs ? 0 : (yO.timeStamp - OO.lastEventMs) / 1e3;
        OO.lastEventMs = yO.timeStamp;
        let LO = EO.dtSec;
        if (null !== LO && kO > 0 && (LO = Math.max(.001, Math.min(.017, kO / EO.readings.length))), null === LO && null !== EO.sensorClock && (0, ZO.i)(OO.kind)) {
          const yO = (0, ZO.u)(OO.kind, OO.lastClock, EO.sensorClock);
          OO.lastClock = EO.sensorClock, LO = 0 === yO ? null : yO
        }
        if (OO.lastReadingMs = yO.timeStamp, this.isPreferred(OO, yO.timeStamp))
          for (const nO of EO.readings) {
            var zO;
            this.sink(nO, null !== (zO = LO) && void 0 !== zO ? zO : kO, `hid${OO.openedOrder}`)
          }
      }
      isPreferred(OO, yO) {
        const EO = OO => 1e6 * ZO.o[OO.kind] + OO.openedOrder;
        for (const kO of this.controllers.values())
          if (kO !== OO && yO - kO.lastReadingMs < 500 && EO(kO) < EO(OO)) return !1;
        return !0
      }
    }
    var JO = EO(92);
    const pO = () => DeviceMotionEvent,
      mO = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, JO.isMobile)(),
      jO = () => {
        var OO;
        const yO = null === (OO = window.screen.orientation) || void 0 === OO ? void 0 : OO.angle;
        return "number" === typeof yO ? yO : "number" === typeof window.orientation ? window.orientation : 0
      };
    class sO {
      constructor(OO, yO) {
        this.sink = OO, this.onStateChanged = yO, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((OO => {
            console.warn("Could not enable the motion sensor", OO)
          }))
        }, this.onMotion = OO => {
          const yO = OO.rotationRate;
          if (!yO || null === yO.alpha && null === yO.beta && null === yO.gamma) return;
          const EO = null === this.lastEventMs ? 0 : (OO.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = OO.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: GO(yO, jO()),
            accel: null
          }, EO, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof pO().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const OO = pO().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof OO) return void this.listen();
        let yO;
        this.disarmGestureRequest();
        try {
          yO = await OO.call(DeviceMotionEvent)
        } catch (EO) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), EO
        }
        this.wanted && ("granted" === yO ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(OO) {
        this.state !== OO && (this.state = OO, this.onStateChanged())
      }
    }
    const oO = "controllerGyroStatusChanged",
      iO = {
        eT: 0,
        wq: 0
      },
      lO = OO => {
        var yO, EO;
        return "undefined" === typeof document || (null === (yO = null === (EO = document.featurePolicy) || void 0 === EO ? void 0 : EO.allowsFeature(OO)) || void 0 === yO || yO)
      };
    class TO {
      constructor() {
        this.processor = new fO, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = OO => {
          const yO = OO.gyroAiming && dO.g.hasConnectedPad();
          var EO, kO;
          yO !== this.phoneRunning && (this.phoneRunning = yO, yO ? null === (EO = this.phone) || void 0 === EO || EO.start() : null === (kO = this.phone) || void 0 === kO || kO.stop());
          if (OO.gyroAiming !== this.running) {
            var LO, zO;
            if (this.running = OO.gyroAiming, this.running) null === (LO = this.hid) || void 0 === LO || LO.start().catch((OO => {
              console.warn("Could not open motion controllers", OO)
            }));
            else null === (zO = this.hid) || void 0 === zO || zO.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          LO.l.Bh(oO, this.getStatus())
        };
        const OO = (() => {
            var OO;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (OO = navigator.hid) && void 0 !== OO ? OO : null
          })(),
          yO = lO("hid");
        this.hidBlocked = null !== OO && !yO, this.hid = OO && yO ? new vO(OO, ((OO, yO, EO) => {
          this.lastHidReadingMs = performance.now(), this.feed(OO, yO, "player", EO)
        }), this.publishStatus) : null;
        const EO = lO("accelerometer") && lO("gyroscope");
        this.phoneBlocked = mO() && !EO, this.phone = mO() && EO ? new sO(((OO, yO, EO) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(OO, yO, "local", EO)
        }), this.publishStatus) : null, LO.l.subscribe(HO.g, this.syncWithSettings), dO.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, HO.i)()), this.publishStatus()
        })), this.syncWithSettings((0, HO.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var OO, yO, EO, kO;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (OO = null === (yO = this.hid) || void 0 === yO ? void 0 : yO.getConnectedKinds()) && void 0 !== OO ? OO : [],
          phoneMotion: null !== (EO = null === (kO = this.phone) || void 0 === kO ? void 0 : kO.getState()) && void 0 !== EO ? EO : "off",
          padConnected: dO.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var OO;
        await (null === (OO = this.phone) || void 0 === OO ? void 0 : OO.requestPermission())
      }
      drainLookDelta() {
        const OO = performance.now();
        OO - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = OO;
        const yO = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const EO = (0, HO.i)();
        return EO.gyroAiming && (OO => {
          let {
            activation: yO,
            isHeld: EO,
            useButton: kO,
            gyroButton: LO
          } = OO;
          return "always" === yO || EO("aiming" === yO ? kO : LO)
        })({
          activation: EO.gyroActivation,
          isHeld: OO => BO.e.isButtonHeld(OO),
          useButton: (0, nO.i)("use"),
          gyroButton: EO.gyroButton
        }) ? ((OO, yO) => ({
          eT: -OO.yawDeg * yO * hO,
          wq: -OO.pitchDeg * yO * hO
        }))(yO, EO.gyroSensitivity) : iO
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(OO, yO) {
        this.feed(OO, yO, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(OO, yO, EO, kO) {
        this.source !== kO && (this.processor.reset(), this.source = kO);
        const LO = this.processor.process(OO, yO, EO);
        this.pendingYawDeg += LO.yawDeg, this.pendingPitchDeg += LO.pitchDeg
      }
    }
    let uO = null;
    const qO = () => (uO || (uO = new TO), uO),
      xO = () => {
        const [OO, yO] = (0, kO.useState)((() => qO().getStatus()));
        return (0, zO.g)(oO, yO), (0, kO.useEffect)((() => {
          yO(qO().getStatus())
        }), []), OO
      }
  },
  11772: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => RO,
      e: () => cO,
      h: () => BO,
      i: () => kO,
      k: () => dO,
      l: () => HO,
      o: () => QO,
      r: () => UO,
      u: () => bO,
      v: () => fO,
      z: () => FO
    });
    const kO = OO => "dualShock4" === OO || "dualSense" === OO,
      LO = 1356,
      zO = 1406,
      nO = [{
        vendorId: LO,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: LO,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: LO,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: LO,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: LO,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: zO,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: zO,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: zO,
        productId: 8199,
        kind: "joyConRight"
      }],
      dO = nO.map((OO => {
        let {
          vendorId: yO,
          productId: EO
        } = OO;
        return {
          vendorId: yO,
          productId: EO
        }
      })),
      BO = (OO, yO) => {
        var EO, kO;
        return null !== (EO = null === (kO = nO.find((EO => EO.vendorId === OO && EO.productId === yO))) || void 0 === kO ? void 0 : kO.kind) && void 0 !== EO ? EO : null
      },
      HO = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      QO = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      hO = 2e3 / 32767,
      VO = 1 / 8192,
      tO = 936 / 13371,
      gO = (OO, yO, EO) => ({
        x: OO.getInt16(yO, !0) * EO,
        y: OO.getInt16(yO + 2, !0) * EO,
        z: OO.getInt16(yO + 4, !0) * EO
      }),
      wO = OO => 0 === OO.x && 0 === OO.y && 0 === OO.z,
      bO = (OO, yO, EO) => null === yO ? null : "dualShock4" === OO ? 16 * (EO - yO & 65535) / 3 / 1e6 : (EO - yO >>> 0) / 3 / 1e6,
      DO = (OO, yO) => "joyConRight" === yO ? {
        x: OO.y,
        y: -OO.z,
        z: -OO.x
      } : {
        x: -OO.y,
        y: OO.z,
        z: -OO.x
      },
      UO = (OO, yO, EO, LO) => kO(OO) ? ((OO, yO, EO, kO) => {
        const LO = ((OO, yO, EO) => "dualShock4" === OO ? 1 === yO && EO >= 63 ? 0 : 17 === yO && EO >= 65 ? 2 : null : 1 === yO && EO >= 62 ? 0 : 49 === yO && EO >= 63 ? 1 : null)(OO, yO, EO.byteLength);
        if (null === LO) return null;
        if (2976 === kO && 1 === yO && 0 !== (4 & EO.getUint8(30))) return null;
        const zO = LO + ("dualShock4" === OO ? 12 : 15),
          nO = gO(EO, zO, hO),
          dO = gO(EO, zO + 6, VO);
        return wO(nO) && wO(dO) ? null : {
          readings: [{
            gyro: nO,
            accel: dO
          }],
          dtSec: null,
          sensorClock: "dualShock4" === OO ? EO.getUint16(LO + 9, !0) : EO.getUint32(LO + 27, !0)
        }
      })(OO, yO, EO, LO) : ((OO, yO, EO) => {
        if (48 !== yO && 49 !== yO || EO.byteLength < 48) return null;
        const kO = [];
        for (let LO = 0; LO < 3; LO++) {
          const yO = gO(EO, 12 + 12 * LO, 244e-6),
            zO = gO(EO, 18 + 12 * LO, tO);
          if (wO(zO) && wO(yO)) return null;
          kO.push({
            gyro: DO(zO, OO),
            accel: DO(yO, OO)
          })
        }
        return {
          readings: kO,
          dtSec: .005,
          sensorClock: null
        }
      })(OO, yO, EO),
      RO = 1,
      KO = [0, 1, 64, 64, 0, 1, 64, 64],
      cO = (OO, yO, EO) => new Uint8Array([15 & OO, ...KO, yO, ...EO]),
      FO = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      fO = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  11065: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => TO,
      e: () => XO,
      g: () => FO,
      i: () => tO.k,
      k: () => xO,
      l: () => qO,
      n: () => fO,
      r: () => NO,
      u: () => tO.t,
      w: () => tO.x,
      x: () => aO,
      z: () => tO.A,
      A: () => sO
    });
    var kO = EO(58),
      LO = EO(21),
      zO = EO(24),
      nO = EO(1759),
      dO = EO(1468),
      BO = EO(11038),
      HO = EO(11073),
      QO = EO(11010),
      hO = EO(10999),
      VO = EO(11075),
      tO = EO(1693),
      gO = EO(11004),
      wO = EO(11512),
      bO = EO(6320),
      DO = EO(718);
    class UO {
      constructor(OO) {
        this.deps = OO, this.pads = new Map
      }
      observe(OO, yO, EO) {
        if (!this.deps.touchOnly) return;
        const kO = this.pads.get(yO.id);
        "proven" !== kO && EO ? (this.pads.set(yO.id, "proven"), void 0 !== kO && this.deps.onReleased(yO, OO, OO.timestampMs - kO)) : void 0 === kO && (this.pads.set(yO.id, OO.timestampMs), this.deps.onHeld(yO, OO)), this.deps.setMayHide("proven" === this.pads.get(yO.id))
      }
    }
    const RO = OO => OO.values.flatMap(((OO, yO) => OO >= gO.M ? [String(yO)] : [])).join(",") || "none",
      KO = (OO, yO, kO, LO, zO) => {
        const nO = (0, tO.f)(),
          dO = document.visibilityState,
          BO = document.hasFocus(),
          HO = "held" === OO ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => EO(5509))), Promise.resolve().then((() => EO(1484))), Promise.resolve().then((() => EO(741)))]).then((EO => {
          let [{
            logControllerHudHoldToGtag: QO
          }, {
            logClientLineFromEveryPage: hO
          }, {
            siteUsed: VO
          }] = EO;
          QO(OO, yO.family, null === zO ? void 0 : Math.round(zO / 1e3)), hO(HO, cO(yO, kO, LO, zO, nO, dO, BO, VO))
        }), (() => {}))
      },
      cO = (OO, yO, EO, kO, LO, zO, nO, dO) => {
        var BO;
        const HO = {
          pad_id: OO.id.slice(0, 120),
          pad_family: OO.family,
          pad_mapping: null !== (BO = null === EO || void 0 === EO ? void 0 : EO.mapping) && void 0 !== BO ? BO : "unread",
          pad_axes: EO ? String(EO.axes.length) : "unread",
          pad_buttons: EO ? String(EO.buttons.length) : "unread",
          pressed: RO(yO),
          ms_since_touch: null === LO ? "none" : String(Math.round(yO.timestampMs - LO)),
          visibility: zO,
          focused: String(nO),
          site: dO
        };
        return null !== kO && (HO.held_ms = String(Math.round(kO))), HO
      };
    const FO = OO => !OO.repeat && !(0, wO.d)(OO.key),
      fO = "PadHidesCursor";
    let GO = !1;
    const ZO = OO => {
        OO !== GO && (GO = OO, document.documentElement.classList.toggle(fO, OO))
      },
      vO = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(OO) {
          let yO = !1,
            EO = !1;
          OO.values.forEach(((OO, kO) => {
            const LO = OO >= (this.buttonsDown[kO] ? gO.P : gO.M);
            LO && !this.buttonsDown[kO] && (yO = !0, EO = !0), this.buttonsDown[kO] = LO
          }));
          return [OO.leftStick, OO.rightStick].forEach(((OO, kO) => {
            const LO = this.stickAnchors[kO];
            Math.hypot(OO.x, OO.y) < (LO ? gO.P : .3) ? this.stickAnchors[kO] = null : (!LO || Math.hypot(OO.x - LO.x, OO.y - LO.y) >= .3) && (this.stickAnchors[kO] = {
              x: OO.x,
              y: OO.y
            }, yO = !0, EO ||= !LO)
          })), yO && (this.lastActivityMs = OO.timestampMs), this.onlyMovedOn = yO && !EO, yO
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(OO) {
          return !(OO - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((OO => OO)) || this.stickAnchors.some((OO => null !== OO)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((OO => null !== OO))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      JO = (pO = () => hO.g.getActiveGamepad(), new UO({
        touchOnly: "touchOnly" === (0, DO.d)(),
        setMayHide: tO.u,
        onHeld: (OO, yO) => {
          KO("held", OO, yO, pO(), null)
        },
        onReleased: (OO, yO, EO) => {
          KO("released", OO, yO, pO(), EO)
        }
      }));
    var pO;
    let mO = null,
      jO = !1;
    const sO = () => jO;
    let oO = null,
      iO = !1,
      lO = null;
    const TO = () => lO;
    let uO = !1;
    const qO = (OO, yO) => {
        if (!vO.observe(OO)) return !1;
        if (JO.observe(OO, yO, vO.isStickOffRest()), uO && vO.wasOnlyMoveOn() && !(0, tO.k)()) return !1;
        uO = !1, jO = !1;
        const EO = !(0, tO.k)();
        return EO && (mO = OO, lO = !GO && iO && oO ? {
          ...oO
        } : null), iO = !1, (0, tO.t)("gamepad"), ZO(!0), (0, VO.k)((0, BO.l)()), EO
      },
      xO = OO => !(0, tO.k)() || OO === mO,
      NO = () => {
        vO.reset()
      },
      IO = () => {
        const OO = LO.e.get("activeInputDevice"),
          yO = "gamepad" === OO ? hO.g.getActivePad() : null;
        return {
          device: OO,
          inGame: (0, dO.F)(),
          padMovesMouse: null !== yO && (0, QO.f)(yO.id)
        }
      },
      YO = OO => {
        document.pointerLockElement ? oO = null : (oO ??= {
          x: 0,
          y: 0
        }, oO.x = OO.clientX, oO.y = OO.clientY)
      },
      XO = () => {
        const OO = new bO.c,
          yO = yO => {
            OO.reset(), uO = !1, (0, tO.t)(yO)
          },
          EO = OO => {
            if (OO.isTrusted) {
              if (OO instanceof KeyboardEvent) {
                if ((0, tO.p)(OO), !FO(OO)) return;
                jO = !0
              }
              if (OO instanceof PointerEvent && "touch" === OO.pointerType) return oO = null, void yO("touch");
              OO instanceof PointerEvent && (YO(OO), iO = !0), ("pointerdown" !== OO.type || (OO => {
                let {
                  device: yO,
                  inGame: EO,
                  padMovesMouse: kO
                } = OO;
                return !("gamepad" === yO && kO && EO)
              })(IO())) && yO("keyboardMouse")
            }
          },
          kO = OO => {
            OO.isTrusted && (oO = null, yO("touch"))
          },
          nO = OO => {
            OO.isTrusted && "touch" !== OO.pointerType && !OO.relatedTarget && (oO = null)
          },
          dO = EO => {
            if (!EO.isTrusted || "touch" === EO.pointerType) return;
            YO(EO);
            const kO = EO.movementX || 0,
              zO = EO.movementY || 0;
            if (0 === kO && 0 === zO) return;
            if (iO = !0, ZO(!1), "keyboardMouse" === LO.e.get("activeInputDevice")) return;
            const nO = vO.isHolding(EO.timeStamp),
              dO = IO(),
              BO = (OO => {
                let {
                  device: yO,
                  inGame: EO,
                  padMovesMouse: kO,
                  padHolding: LO
                } = OO;
                return ("gamepad" !== yO || !kO) && "keyboardMouse" !== yO && (EO || !LO)
              })({
                ...dO,
                inGame: dO.inGame && (0, HO.f)(),
                padHolding: nO
              });
            BO && OO.add(kO, zO, EO.timeStamp) && (yO("keyboardMouse"), uO = vO.isStickOffRest())
          },
          BO = OO => {
            ZO("gamepad" === OO)
          },
          QO = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", EO, QO), window.addEventListener("pointerdown", EO, QO), window.addEventListener("wheel", EO, QO), window.addEventListener("touchstart", kO, QO), window.addEventListener("pointermove", dO, QO), window.addEventListener("pointerout", nO, QO);
        const hO = zO.l.subscribe("appManagerUpdated|activeInputDevice", BO);
        return BO(LO.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", EO, QO), window.removeEventListener("pointerdown", EO, QO), window.removeEventListener("wheel", EO, QO), window.removeEventListener("touchstart", kO, QO), window.removeEventListener("pointermove", dO, QO), window.removeEventListener("pointerout", nO, QO), oO = null, zO.l.unsubscribe(hO), ZO(!1)
        }
      },
      aO = () => {
        const [OO, yO] = (0, kO.useState)(BO.l);
        return (0, nO.g)(BO.d, (() => {
          yO((0, BO.l)())
        })), (0, nO.g)(hO.e, (() => {
          yO((0, BO.l)())
        })), OO
      }
  },
  11046: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      h: () => LO
    });
    const kO = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      LO = OO => kO.includes(OO)
  },
  11073: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      f: () => QO,
      j: () => BO,
      n: () => dO
    });
    var kO = EO(21),
      LO = EO(1962),
      zO = EO(2167);
    const nO = new Map,
      dO = (OO, yO) => (nO.has(OO) && console.warn(`Gameplay blocker "${OO}" registered twice; the newer one replaces it.`), nO.set(OO, yO), () => {
        nO.get(OO) === yO && nO.delete(OO)
      }),
      BO = () => (0, zO.f)(document.activeElement),
      HO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [yO, EO] of nO)
          if (!OO.includes(yO) && EO()) return yO;
        return null
      },
      QO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === kO.e.get("gameState") && (!(0, LO.o)() && (!BO() && null === HO(OO)))
      }
  },
  11004: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => cO,
      D: () => KO,
      H: () => DO,
      I: () => bO,
      K: () => HO,
      M: () => VO,
      P: () => tO,
      R: () => LO,
      S: () => kO,
      U: () => FO,
      Y: () => JO,
      Z: () => jO,
      b: () => sO,
      c: () => pO,
      f: () => QO,
      i: () => BO,
      m: () => dO,
      n: () => GO,
      q: () => UO,
      t: () => fO,
      u: () => zO,
      v: () => hO,
      x: () => RO,
      z: () => mO
    });
    const kO = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      LO = kO.length,
      zO = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(LO).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: OO
        }
      },
      nO = Object.fromEntries(kO.map(((OO, yO) => [OO, yO]))),
      dO = OO => nO[OO],
      BO = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const kO = Math.hypot(OO.x, OO.y);
        if (kO <= yO) return {
          x: 0,
          y: 0
        };
        const LO = Math.min(1, (kO - yO) / Math.max(1e-4, EO - yO));
        return {
          x: OO.x / kO * LO,
          y: OO.y / kO * LO
        }
      },
      HO = ["exponential", "linear", "boost"],
      QO = (OO, yO) => {
        const EO = Math.hypot(OO.x, OO.y);
        if (0 === EO) return {
          x: 0,
          y: 0
        };
        const kO = ((OO, yO) => {
          const EO = Math.max(0, Math.min(1, OO));
          return "linear" === yO ? EO : EO * EO
        })(EO, yO);
        return {
          x: OO.x / EO * kO,
          y: OO.y / EO * kO
        }
      },
      hO = .5,
      VO = .3,
      tO = .2,
      gO = dO("LT"),
      wO = dO("RT"),
      bO = OO => OO === gO || OO === wO,
      DO = (OO, yO) => {
        const EO = dO(yO);
        return bO(EO) ? OO[EO] > .35 : OO[EO] >= hO
      },
      UO = (OO, yO) => OO.map(((OO, EO) => bO(EO) ? yO[EO] ? OO > .35 : OO >= .55 : OO >= hO)),
      RO = ["Up", "Down", "Left", "Right"],
      KO = OO => RO.includes(OO),
      cO = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(OO.x, OO.y) < yO ? null : Math.abs(OO.x) > Math.abs(OO.y) ? OO.x > 0 ? "Right" : "Left" : OO.y > 0 ? "Down" : "Up"
      },
      FO = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      fO = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      GO = ["default", "slow", "off"],
      ZO = 800,
      vO = 250,
      JO = (OO, yO) => "off" === yO ? null : "slow" === yO ? {
        initialDelayMs: Math.max(OO.initialDelayMs, ZO),
        intervalMs: Math.max(OO.intervalMs, vO)
      } : OO;
    class pO {
      constructor(OO) {
        this.readTiming = OO, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(OO, yO) {
        return OO ? this.held ? !!(this.timing && yO >= this.nextFireMs) && (this.nextFireMs = yO + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = yO + (null !== (EO = null === (kO = this.timing) || void 0 === kO ? void 0 : kO.initialDelayMs) && void 0 !== EO ? EO : 0), !0) : (this.held = !1, !1);
        var EO, kO
      }
      reset() {
        this.held = !1
      }
    }
    const mO = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      jO = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class sO {
      constructor(OO) {
        this.timer = OO, this.direction = null
      }
      update(OO, yO) {
        return OO !== this.direction && (this.timer.reset(), this.direction = OO), this.timer.update(null !== OO, yO) ? OO : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  11564: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      g: () => zO
    });
    let kO = -1 / 0;
    const LO = () => {
        kO = performance.now()
      },
      zO = OO => performance.now() - kO < OO
  },
  11518: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      g: () => zO
    });
    var kO = EO(11038),
      LO = EO(11004);
    const zO = OO => (0, LO.Y)(OO, (0, kO.i)().buttonRepeat),
      nO = OO => new LO.c((() => zO(OO)))
  },
  11055: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO,
      f: () => zO,
      i: () => dO
    });
    var kO = EO(24),
      LO = EO(11038);
    const zO = (OO, yO) => "OpenShop" === OO ? "shop" === yO : "OpenLobbyLeaderboard" !== OO || "leaderboard" === yO;
    let nO = !1;
    const dO = OO => {
        OO !== nO && (nO = OO, kO.l.Bh(LO.d, (0, LO.i)()))
      },
      BO = () => ((OO, yO) => "shop" === OO && yO ? "shop" : "leaderboard")((0, LO.i)().leaderboardButton, nO)
  },
  11052: (OO, yO, EO) => {
    EO.d(yO, {
      C: () => QO,
      E: () => BO,
      H: () => dO,
      L: () => cO,
      P: () => VO,
      R: () => tO,
      V: () => hO,
      X: () => KO,
      Y: () => HO,
      Z: () => DO,
      bb: () => vO,
      d: () => iO,
      db: () => RO,
      eb: () => wO,
      g: () => TO,
      gb: () => bO,
      hb: () => gO,
      jb: () => UO,
      k: () => JO,
      lb: () => jO,
      nb: () => zO,
      o: () => nO,
      ob: () => FO,
      qb: () => lO,
      s: () => ZO,
      sb: () => GO,
      u: () => fO,
      x: () => sO,
      y: () => oO
    });
    var kO = EO(11033),
      LO = EO(11004);
    const zO = {
        min: 25,
        max: 500,
        step: 5
      },
      nO = {
        min: 25,
        max: 100,
        step: 5
      },
      dO = {
        min: 0,
        max: .4,
        step: .01
      },
      BO = {
        min: 25,
        max: 300,
        step: 5
      },
      HO = {
        min: .5,
        max: 6,
        step: .1
      },
      QO = (OO, yO) => {
        if (!Number.isFinite(OO)) return yO.min;
        const EO = yO.min + Math.round((OO - yO.min) / yO.step) * yO.step,
          kO = Math.min(yO.max, Math.max(yO.min, EO));
        return Math.round(1e3 * kO) / 1e3
      },
      hO = OO => `${Math.round(OO)}%`,
      VO = OO => hO(100 * OO),
      tO = OO => `${OO.toFixed(1)}\xd7`,
      gO = [{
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
      wO = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      bO = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      DO = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      UO = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      RO = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      KO = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      cO = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      FO = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      fO = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      GO = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ZO = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      vO = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      JO = {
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
      pO = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      mO = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      jO = kO.f.map((OO => {
        let {
          group: yO,
          actions: EO
        } = OO;
        const kO = EO.map((OO => ({
          kind: "action",
          action: OO
        })));
        return {
          titleKey: pO[yO],
          rows: "gameplay" === yO ? [...mO, ...kO] : kO
        }
      })),
      sO = LO.S.filter((OO => "Home" !== OO)),
      oO = 1e4;
    class iO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = OO, this.openButton = yO, this.accepts = EO, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(OO, yO) {
        var EO;
        this.updateIgnored(OO, yO);
        const kO = yO - (null !== (EO = this.startMs) && void 0 !== EO ? EO : yO) >= 250;
        for (const LO of sO)
          if (LO !== this.cancelButton && kO && !this.ignoredUntilMs.has(LO) && OO.wasPressed(LO) && this.accepts(LO)) return {
            kind: "bind",
            button: LO
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (OO.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = yO
        }
        return null === this.cancelDownAtMs ? null : OO.isHeld(this.cancelButton) && yO - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : OO.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(OO) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (OO - this.cancelDownAtMs) / 700)
      }
      updateIgnored(OO, yO) {
        if (null === this.startMs) {
          this.startMs = yO;
          for (const yO of sO) OO.isDown(yO) && this.ignoredUntilMs.set(yO, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, yO + 250)
        }
        for (const [EO, kO] of this.ignoredUntilMs) {
          const LO = OO.isDown(EO);
          kO === 1 / 0 ? LO || EO !== this.openButton ? LO || this.ignoredUntilMs.delete(EO) : this.ignoredUntilMs.set(EO, yO + 250) : yO >= kO ? this.ignoredUntilMs.delete(EO) : LO && this.ignoredUntilMs.set(EO, 1 / 0)
        }
      }
    }
    const lO = 6e3;
    class TO {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(OO, yO) {
        let {
          pressed: EO,
          held: kO
        } = OO;
        if (EO) {
          const OO = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== OO && yO - OO < 1500 ? [...this.pressesAtMs, yO] : [yO], this.pressesAtMs.length >= 3) return 1
        }
        return kO ? (this.downAtMs ??= yO, Math.min(1, (yO - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  11594: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => tO,
      g: () => VO,
      h: () => LO.j,
      j: () => LO.m,
      m: () => LO.o,
      n: () => LO.s
    });
    var kO = EO(2937),
      LO = EO(1443);
    const zO = OO => {
        const yO = [];
        let EO = OO;
        for (; EO && EO !== document.body;) {
          const OO = getComputedStyle(EO).zIndex;
          "auto" !== OO && yO.push(Number(OO) || 0), EO = EO.parentElement
        }
        return yO.reverse()
      },
      nO = (OO, yO) => {
        const EO = ((OO, yO) => {
          const EO = Math.max(OO.length, yO.length);
          for (let zO = 0; zO < EO; zO++) {
            var kO, LO;
            const EO = (null !== (kO = OO[zO]) && void 0 !== kO ? kO : 0) - (null !== (LO = yO[zO]) && void 0 !== LO ? LO : 0);
            if (0 !== EO) return EO
          }
          return 0
        })(zO(OO), zO(yO));
        if (0 !== EO) return EO > 0;
        if (OO.contains(yO)) return !1;
        if (yO.contains(OO)) return !0;
        const kO = OO.compareDocumentPosition(yO);
        return !!(kO & Node.DOCUMENT_POSITION_PRECEDING) || !(kO & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      dO = (OO, yO) => {
        var EO;
        return null !== (EO = nO(OO.root, yO.root)) && void 0 !== EO ? EO : OO.order > yO.order
      },
      BO = (OO, yO) => yO.some((yO => !yO.contains(OO) && !OO.contains(yO) && !0 === nO(yO, OO)));
    let HO = null,
      QO = null,
      hO = -1;
    const VO = () => {
        var OO;
        const yO = null === (OO = document.timeline) || void 0 === OO ? void 0 : OO.currentTime,
          EO = "number" === typeof yO ? yO : null;
        if (null !== EO && EO === QO && hO === (0, LO.b)()) return HO;
        let zO = null;
        const nO = [],
          VO = [...document.querySelectorAll("[data-pad-covers]")].filter(kO.t);
        for (const HO of (0, LO.f)()) {
          const OO = HO.getRoot(),
            yO = !!OO && (0, kO.t)(OO) && !BO(OO, VO);
          if (HO.shown && !yO && nO.push(HO), HO.shown = yO, !OO || !yO) continue;
          const EO = {
            layer: HO,
            root: OO,
            order: HO.order
          };
          zO && !dO(EO, zO) || (zO = EO)
        }
        HO = zO, QO = EO, hO = (0, LO.b)();
        for (const kO of nO)(0, LO.i)(kO);
        return HO
      },
      tO = () => {
        const OO = VO();
        return !(null === OO || void 0 === OO || !OO.layer.close) && (OO.layer.close(), QO = null, !0)
      }
  },
  11727: (OO, yO, EO) => {
    function kO(OO, yO) {
      return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(yO * OO.length))]
    }

    function LO(OO) {
      return OO.toFixed(1)
    }
    EO.d(yO, {
      d: () => LO,
      f: () => kO
    })
  },
  11605: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => LO
    });
    var kO = EO(24);
    const LO = "localBlockBroken";

    function zO() {
      return {
        onPlayerChangeBlock(OO, yO, EO, zO, nO, dO) {
          "Air" === dO && kO.l.Bh(LO)
        }
      }
    }
  },
  11590: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(1402);

    function LO(OO, yO) {
      var EO, LO;
      try {
        const EO = (0, kO.c)();
        if ("function" === typeof EO) {
          const kO = new EO(OO, yO);
          if (kO.type === OO) return kO
        }
      } catch {}
      const zO = document.createEvent("Event");
      return zO.initEvent(OO, null !== (EO = null === yO || void 0 === yO ? void 0 : yO.bubbles) && void 0 !== EO && EO, null !== (LO = null === yO || void 0 === yO ? void 0 : yO.cancelable) && void 0 !== LO && LO), zO
    }
  },
  11088: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  11093: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  11096: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11099: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11106: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  11115: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11122: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  11130: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11136: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11140: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  11148: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  11150: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11155: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  11160: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11167: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11169: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11174: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  11180: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  11186: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  11195: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  11203: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  11210: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  11215: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  11224: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  11226: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  11233: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  11237: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  11239: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11241: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  11249: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  11254: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  11258: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  11266: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  11273: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11275: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  11279: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  11286: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  11288: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  11297: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11306: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11310: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11315: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  11321: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  11326: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11334: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  11341: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11347: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11353: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  11359: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  11362: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11371: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RT.a0523211130959598bed.svg"
  },
  11375: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11380: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11386: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11394: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  11396: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11400: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  11409: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  11412: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  11419: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  11427: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  11436: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  11443: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  11449: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  11453: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  11459: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  11463: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  11471: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  11473: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  11481: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  11487: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  11490: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  11492: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  11495: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  11498: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  11504: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);