export const id = 351;
export const ids = [351];
export const modules = {
  43666: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $: () => bP,
      $c: () => Me,
      $d: () => Ge,
      $f: () => dN,
      Ad: () => ne,
      B: () => Re,
      Bb: () => PN,
      Bc: () => BP,
      Be: () => fN,
      Bf: () => eM,
      D: () => qP,
      Dd: () => mP,
      Df: () => NM,
      Ec: () => ge,
      F: () => We,
      Fb: () => LP,
      Fc: () => Ce,
      Fe: () => pN,
      Ff: () => qM,
      Gf: () => ON,
      Hd: () => le,
      He: () => nN,
      I: () => De,
      Id: () => Qe,
      Jb: () => tP,
      Jc: () => IP,
      Je: () => AN,
      Kc: () => MP,
      Kd: () => uP,
      Kf: () => SN,
      Lb: () => qe,
      Le: () => aN,
      M: () => ke,
      Mc: () => xP,
      Md: () => CP,
      Nb: () => He,
      Nc: () => ze,
      Od: () => oe,
      Oe: () => vN,
      Of: () => uN,
      Q: () => GP,
      Qb: () => XP,
      Qd: () => RP,
      Rc: () => sP,
      Re: () => TN,
      Sd: () => iP,
      Sf: () => cN,
      T: () => Le,
      Tb: () => Oe,
      Tc: () => lP,
      Td: () => oP,
      Ue: () => JN,
      W: () => re,
      Wb: () => eN,
      Wc: () => NP,
      Wf: () => wN,
      Xb: () => Je,
      Xd: () => eP,
      Xe: () => GN,
      Yd: () => be,
      Yf: () => EN,
      Z: () => lM,
      Zb: () => ae,
      Zc: () => Ke,
      _c: () => Ve,
      _e: () => gN,
      bc: () => ce,
      bd: () => je,
      bf: () => oN,
      c: () => ye,
      cf: () => tM,
      cg: () => BN,
      db: () => ie,
      dd: () => YP,
      de: () => Fe,
      e: () => Ye,
      ed: () => ue,
      fb: () => cP,
      fc: () => PP,
      ff: () => jN,
      fg: () => hN,
      g: () => Ze,
      gb: () => aP,
      gd: () => he,
      ge: () => xe,
      gg: () => UN,
      ib: () => Ie,
      ic: () => hP,
      ie: () => lN,
      if: () => kN,
      jd: () => me,
      jg: () => ZN,
      k: () => we,
      kc: () => fe,
      ke: () => yM,
      kg: () => VN,
      lb: () => OP,
      ld: () => yN,
      lf: () => KN,
      m: () => sN,
      nb: () => Ee,
      nc: () => ve,
      nd: () => YN,
      ne: () => bN,
      nf: () => DN,
      oc: () => yP,
      og: () => IN,
      pe: () => HN,
      pf: () => WN,
      q: () => tN,
      qb: () => MN,
      qd: () => Se,
      qg: () => XN,
      rb: () => qN,
      rc: () => Xe,
      rd: () => Ae,
      re: () => FN,
      rg: () => CN,
      sc: () => de,
      sf: () => zN,
      t: () => te,
      te: () => rN,
      tg: () => RN,
      u: () => gP,
      uf: () => YM,
      v: () => rP,
      vb: () => Te,
      vd: () => pe,
      ve: () => LN,
      wc: () => QP,
      wg: () => mN,
      x: () => Be,
      xb: () => NN,
      xf: () => PM,
      ye: () => iN,
      yf: () => MM,
      z: () => fP,
      zc: () => se,
      zd: () => Ue
    });
    const Me = -2147483648,
      qe = 12,
      ye = 12,
      Ye = 4095,
      te = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      le = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      se = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      Qe = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      xe = {
        Alive: 16
      },
      Re = 32,
      Le = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      me = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      he = 4294967295,
      ue = 0,
      He = 4294967295,
      Xe = 4,
      de = 123,
      Ve = -2147483648,
      Fe = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      Se = 51,
      Ze = 5,
      je = 4294967295,
      Ke = 4294967295,
      ze = 128,
      We = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      ke = 16,
      De = 255,
      Je = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      ve = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      pe = {
        Hotbar: 256,
        Drop: 257
      },
      Ae = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      ne = {
        Rate: 0,
        Gyro: 1
      },
      Ue = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      we = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      Ee = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      Te = {
        LookPointed: 1,
        Held: 2
      },
      oe = 3,
      ge = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      Ge = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      re = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Be = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Ce = {
        Stackable: 1
      },
      fe = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      Ie = {
        Detail: 1,
        RoomForOne: 2
      },
      ie = {
        HaveIngredients: 1,
        Listed: 2
      },
      Oe = {
        HasOpts: 1
      },
      ce = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      ae = {
        Up: 1,
        Down: 2
      },
      be = {
        TwoD: 1,
        Loop: 2
      },
      eP = {
        StopAfter: 1
      },
      PP = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      NP = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      MP = 255,
      qP = 65535,
      yP = 255,
      YP = 65535,
      tP = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      lP = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      sP = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      QP = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      xP = 4294967295,
      RP = 4294967295,
      LP = 255,
      mP = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      hP = {
        critical: 123
      },
      uP = 4294967295,
      HP = {
        BYTES: 4,
        tR: (ee, Pe) => ee.getUint32(Pe + 0, !0)
      },
      XP = {
        BYTES: 12,
        serverId: (ee, Pe) => ee.getInt32(Pe + 0, !0),
        index: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        kind: (ee, Pe) => ee.getUint16(Pe + 8, !0)
      },
      dP = {
        BYTES: 20,
        pos: (ee, Pe, Ne) => ee.getInt32(Pe + 0 + 4 * Ne, !0),
        actual: (ee, Pe) => ee.getUint32(Pe + 12, !0),
        dataLen: (ee, Pe) => ee.getUint32(Pe + 16, !0)
      },
      VP = {
        BYTES: 20,
        what: (ee, Pe) => ee.getUint8(Pe + 0),
        value: (ee, Pe) => ee.getInt16(Pe + 2, !0),
        pos: (ee, Pe, Ne) => ee.getInt32(Pe + 4 + 4 * Ne, !0),
        block: (ee, Pe) => ee.getUint32(Pe + 16, !0)
      },
      FP = {
        BYTES: 4,
        item: (ee, Pe) => ee.getUint16(Pe + 0, !0),
        slot: (ee, Pe) => ee.getUint8(Pe + 2)
      },
      SP = {
        BYTES: 16,
        target: (ee, Pe) => ee.getInt32(Pe + 0, !0),
        damage: (ee, Pe) => ee.getFloat32(Pe + 4, !0),
        distance: (ee, Pe) => ee.getFloat32(Pe + 8, !0),
        crit: (ee, Pe) => ee.getUint8(Pe + 12)
      },
      ZP = {
        BYTES: 4,
        slot: (ee, Pe) => ee.getUint16(Pe + 0, !0)
      },
      jP = {
        BYTES: 20,
        what: (ee, Pe) => ee.getUint8(Pe + 0),
        value: (ee, Pe) => ee.getInt16(Pe + 2, !0),
        pos: (ee, Pe, Ne) => ee.getInt32(Pe + 4 + 4 * Ne, !0),
        block: (ee, Pe) => ee.getUint32(Pe + 16, !0)
      },
      KP = {
        BYTES: 12,
        serverId: (ee, Pe) => ee.getInt32(Pe + 0, !0),
        index: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        what: (ee, Pe) => ee.getUint16(Pe + 8, !0)
      },
      zP = {
        BYTES: 24,
        cx: (ee, Pe) => ee.getInt32(Pe + 0, !0),
        cy: (ee, Pe) => ee.getInt32(Pe + 4, !0),
        cz: (ee, Pe) => ee.getInt32(Pe + 8, !0),
        slot: (ee, Pe) => ee.getUint32(Pe + 12, !0),
        generation: (ee, Pe) => ee.getUint32(Pe + 16, !0),
        flags: (ee, Pe) => ee.getUint32(Pe + 20, !0)
      },
      WP = {
        BYTES: 44,
        pos: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        sound: (ee, Pe) => ee.getUint16(Pe + 24, !0),
        flags: (ee, Pe) => ee.getUint16(Pe + 26, !0),
        handle: (ee, Pe) => ee.getUint32(Pe + 28, !0),
        volume: (ee, Pe) => ee.getFloat32(Pe + 32, !0),
        rate: (ee, Pe) => ee.getFloat32(Pe + 36, !0),
        refDist: (ee, Pe) => ee.getFloat32(Pe + 40, !0)
      },
      kP = {
        BYTES: 28,
        pos: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        handle: (ee, Pe) => ee.getUint32(Pe + 24, !0)
      },
      DP = {
        BYTES: 16,
        handle: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        volume: (ee, Pe) => ee.getFloat32(Pe + 4, !0),
        rate: (ee, Pe) => ee.getFloat32(Pe + 8, !0),
        refDist: (ee, Pe) => ee.getFloat32(Pe + 12, !0)
      },
      JP = {
        BYTES: 12,
        handle: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        to: (ee, Pe) => ee.getFloat32(Pe + 4, !0),
        ms: (ee, Pe) => ee.getUint16(Pe + 8, !0),
        flags: (ee, Pe) => ee.getUint16(Pe + 10, !0)
      },
      vP = {
        BYTES: 4,
        handle: (ee, Pe) => ee.getUint32(Pe + 0, !0)
      },
      pP = {
        BYTES: 8,
        reason: (ee, Pe) => ee.getUint8(Pe + 0),
        code: (ee, Pe) => ee.getUint8(Pe + 1),
        version: (ee, Pe) => ee.getUint32(Pe + 4, !0)
      },
      AP = {
        BYTES: 4,
        key: (ee, Pe) => ee.getUint8(Pe + 0),
        tag: (ee, Pe) => ee.getUint8(Pe + 1)
      },
      nP = {
        BYTES: 16,
        save: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        index: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        ptr: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        len: (ee, Pe) => ee.getUint32(Pe + 12, !0)
      },
      UP = {
        BYTES: 16,
        save: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        kind: (ee, Pe) => ee.getUint8(Pe + 4),
        parts: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        bytes: (ee, Pe) => ee.getUint32(Pe + 12, !0)
      },
      wP = {
        BYTES: 4,
        totalTicks: (ee, Pe) => ee.getUint32(Pe + 0, !0)
      },
      EP = {
        BYTES: 24,
        what: (ee, Pe) => ee.getUint8(Pe + 0),
        int: (ee, Pe) => ee.getInt32(Pe + 4, !0),
        x: (ee, Pe) => ee.getFloat64(Pe + 8, !0),
        y: (ee, Pe) => ee.getFloat64(Pe + 16, !0)
      },
      TP = {
        BYTES: 8,
        what: (ee, Pe) => ee.getUint8(Pe + 0),
        kind: (ee, Pe) => ee.getUint8(Pe + 1),
        save: (ee, Pe) => ee.getUint32(Pe + 4, !0)
      },
      oP = {
        BYTES: 4,
        Rt: (ee, Pe) => ee.getUint16(Pe + 0, !0)
      },
      gP = {
        BYTES: 360,
        eye: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        localPos: (ee, Pe, Ne) => ee.getFloat64(Pe + 24 + 8 * Ne, !0),
        NNe: (ee, Pe, Ne) => ee.getFloat64(Pe + 48 + 8 * Ne, !0),
        viewProj: (ee, Pe, Ne) => ee.getFloat32(Pe + 72 + 4 * Ne, !0),
        origin: (ee, Pe, Ne) => ee.getInt32(Pe + 136 + 4 * Ne, !0),
        heading: (ee, Pe) => ee.getFloat32(Pe + 148, !0),
        pitch: (ee, Pe) => ee.getFloat32(Pe + 152, !0),
        tanHalfFovX: (ee, Pe) => ee.getFloat32(Pe + 156, !0),
        tanHalfFovY: (ee, Pe) => ee.getFloat32(Pe + 160, !0),
        viewportCss: (ee, Pe, Ne) => ee.getFloat32(Pe + 164 + 4 * Ne, !0),
        localVel: (ee, Pe, Ne) => ee.getFloat32(Pe + 172 + 4 * Ne, !0),
        actionDir: (ee, Pe, Ne) => ee.getFloat32(Pe + 184 + 4 * Ne, !0),
        localId: (ee, Pe) => ee.getInt32(Pe + 196, !0),
        playerFlags: (ee, Pe) => ee.getUint32(Pe + 200, !0),
        targetBlock: (ee, Pe, Ne) => ee.getInt32(Pe + 204 + 4 * Ne, !0),
        targetAdjacent: (ee, Pe, Ne) => ee.getInt32(Pe + 216 + 4 * Ne, !0),
        targetBlockId: (ee, Pe) => ee.getUint32(Pe + 228, !0),
        targetNormal: (ee, Pe, Ne) => ee.getInt8(Pe + 232 + 1 * Ne),
        targetFlags: (ee, Pe) => ee.getUint8(Pe + 235),
        pickedEntity: (ee, Pe) => ee.getInt32(Pe + 236, !0),
        breakingPos: (ee, Pe, Ne) => ee.getInt32(Pe + 240 + 4 * Ne, !0),
        breakingProgress: (ee, Pe) => ee.getFloat32(Pe + 252, !0),
        aK: (ee, Pe) => ee.getUint16(Pe + 256, !0),
        selectedSlot: (ee, Pe) => ee.getUint8(Pe + 258),
        heldFlags: (ee, Pe) => ee.getUint8(Pe + 259),
        heldAttrVersion: (ee, Pe) => ee.getUint32(Pe + 260, !0),
        inventoryVersion: (ee, Pe) => ee.getUint32(Pe + 264, !0),
        effectsVersion: (ee, Pe) => ee.getUint32(Pe + 268, !0),
        entitiesVersion: (ee, Pe) => ee.getUint32(Pe + 272, !0),
        entRenderPtr: (ee, Pe) => ee.getUint32(Pe + 276, !0),
        entCapacity: (ee, Pe) => ee.getUint32(Pe + 280, !0),
        frameMs: (ee, Pe) => ee.getFloat32(Pe + 284, !0),
        fps: (ee, Pe) => ee.getFloat32(Pe + 288, !0),
        entVisPtr: (ee, Pe) => ee.getUint32(Pe + 292, !0),
        momentumFrac: (ee, Pe) => ee.getFloat32(Pe + 296, !0),
        chunkSlotsPtr: (ee, Pe) => ee.getUint32(Pe + 300, !0),
        chunkSlotsLen: (ee, Pe) => ee.getUint32(Pe + 304, !0),
        walkThroughPtr: (ee, Pe) => ee.getUint32(Pe + 308, !0),
        walkThroughLen: (ee, Pe) => ee.getUint32(Pe + 312, !0),
        audioViewPtr: (ee, Pe) => ee.getUint32(Pe + 316, !0),
        inventoryViewPtr: (ee, Pe) => ee.getUint32(Pe + 320, !0),
        eventOverflowGen: (ee, Pe) => ee.getUint32(Pe + 324, !0),
        eventOverflowMask: (ee, Pe) => ee.getUint32(Pe + 328, !0),
        promptEntity: (ee, Pe) => ee.getInt32(Pe + 332, !0),
        replayViewPtr: (ee, Pe) => ee.getUint32(Pe + 336, !0),
        slotIcon: (ee, Pe) => ee.getUint32(Pe + 340, !0),
        localDeaths: (ee, Pe) => ee.getUint32(Pe + 344, !0),
        cameraFar: (ee, Pe) => ee.getFloat32(Pe + 348, !0),
        gliderBoostFuel: (ee, Pe) => ee.getUint32(Pe + 352, !0),
        interactLabel: (ee, Pe) => ee.getUint16(Pe + 356, !0),
        interactIcon: (ee, Pe) => ee.getUint16(Pe + 358, !0)
      },
      GP = {
        BYTES: 16,
        voxelsPtr: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        version: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        generation: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        held: (ee, Pe) => ee.getUint32(Pe + 12, !0)
      },
      rP = {
        BYTES: 64,
        listener: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        forward: (ee, Pe, Ne) => ee.getFloat32(Pe + 24 + 4 * Ne, !0),
        up: (ee, Pe, Ne) => ee.getFloat32(Pe + 36 + 4 * Ne, !0),
        dropped: (ee, Pe) => ee.getUint32(Pe + 48, !0),
        unfollowed: (ee, Pe) => ee.getUint32(Pe + 52, !0),
        underwater: (ee, Pe) => ee.getUint32(Pe + 56, !0),
        waterNear: (ee, Pe) => ee.getUint32(Pe + 60, !0)
      },
      BP = {
        BYTES: 8,
        item: (ee, Pe) => ee.getUint16(Pe + 0, !0),
        amount: (ee, Pe) => ee.getUint16(Pe + 2, !0),
        attrVersion: (ee, Pe) => ee.getUint32(Pe + 4, !0)
      },
      CP = {
        BYTES: 76,
        version: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        state: (ee, Pe) => ee.getUint8(Pe + 4),
        cameraMode: (ee, Pe) => ee.getUint8(Pe + 5),
        tR: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        totalTicks: (ee, Pe) => ee.getUint32(Pe + 12, !0),
        speed: (ee, Pe) => ee.getFloat32(Pe + 16, !0),
        markIn: (ee, Pe) => ee.getUint32(Pe + 20, !0),
        markOut: (ee, Pe) => ee.getUint32(Pe + 24, !0),
        editVersion: (ee, Pe) => ee.getUint32(Pe + 28, !0),
        drops: (ee, Pe, Ne) => ee.getUint32(Pe + 32 + 4 * Ne, !0)
      },
      fP = {
        BYTES: 6,
        flags: (ee, Pe) => ee.getUint8(Pe + 0),
        harvestType: (ee, Pe) => ee.getUint8(Pe + 1),
        harvestLevel: (ee, Pe) => ee.getUint8(Pe + 2),
        attachedTop: (ee, Pe) => ee.getUint16(Pe + 4, !0)
      },
      IP = {
        BYTES: 3,
        flags: (ee, Pe) => ee.getUint8(Pe + 0),
        harvests: (ee, Pe) => ee.getUint8(Pe + 1),
        level: (ee, Pe) => ee.getUint8(Pe + 2)
      },
      iP = {
        BYTES: 12,
        item: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        amount: (ee, Pe) => ee.getFloat64(Pe + 4, !0)
      },
      OP = {
        BYTES: 16,
        recipes: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        ingredients: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        craftAllTimes: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        flags: (ee, Pe) => ee.getUint32(Pe + 12, !0)
      },
      cP = {
        BYTES: 10,
        item: (ee, Pe) => ee.getUint16(Pe + 0, !0),
        recipe: (ee, Pe) => ee.getUint16(Pe + 2, !0),
        produces: (ee, Pe) => ee.getUint16(Pe + 4, !0),
        requires: (ee, Pe) => ee.getUint16(Pe + 6, !0),
        flags: (ee, Pe) => ee.getUint8(Pe + 8)
      },
      aP = {
        BYTES: 4,
        amount: (ee, Pe) => ee.getUint16(Pe + 0, !0),
        items: (ee, Pe) => ee.getUint16(Pe + 2, !0)
      },
      bP = {
        BYTES: 8,
        amount: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        item: (ee, Pe) => ee.getUint16(Pe + 4, !0),
        from: (ee, Pe) => ee.getUint16(Pe + 6, !0)
      },
      eN = {
        BYTES: 16,
        serverId: (ee, Pe) => ee.getInt32(Pe + 0, !0),
        len: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        kind: (ee, Pe) => ee.getUint16(Pe + 8, !0),
        variation: (ee, Pe) => ee.getUint16(Pe + 10, !0),
        pose: (ee, Pe) => ee.getUint8(Pe + 12),
        meta: (ee, Pe) => ee.getUint8(Pe + 13),
        mesh: (ee, Pe) => ee.getUint8(Pe + 14),
        flags: (ee, Pe) => ee.getUint8(Pe + 15)
      },
      PN = {
        BYTES: 104,
        terrainOpaque: (ee, Pe) => ee.getUint32(Pe + 0, !0),
        terrainTransparent: (ee, Pe) => ee.getUint32(Pe + 4, !0),
        terrainPack: (ee, Pe) => ee.getUint32(Pe + 8, !0),
        earthSky: (ee, Pe) => ee.getUint32(Pe + 12, !0),
        skyMeshes: (ee, Pe) => ee.getUint32(Pe + 16, !0),
        regular: (ee, Pe) => ee.getUint32(Pe + 20, !0),
        thin: (ee, Pe) => ee.getUint32(Pe + 24, !0),
        line: (ee, Pe) => ee.getUint32(Pe + 28, !0),
        text: (ee, Pe) => ee.getUint32(Pe + 32, !0),
        particles: (ee, Pe) => ee.getUint32(Pe + 36, !0),
        terrainParts: (ee, Pe) => ee.getUint32(Pe + 40, !0),
        terrainCompiling: (ee, Pe) => ee.getUint32(Pe + 44, !0),
        ringCopiesMax: (ee, Pe) => ee.getUint32(Pe + 48, !0),
        ringBusyWrites: (ee, Pe) => ee.getUint32(Pe + 52, !0),
        glCalls: (ee, Pe) => ee.getUint32(Pe + 56, !0),
        glDraws: (ee, Pe) => ee.getUint32(Pe + 60, !0),
        glBufferBinds: (ee, Pe) => ee.getUint32(Pe + 64, !0),
        glRangeBinds: (ee, Pe) => ee.getUint32(Pe + 68, !0),
        glAttributes: (ee, Pe) => ee.getUint32(Pe + 72, !0),
        glUniforms: (ee, Pe) => ee.getUint32(Pe + 76, !0),
        glBufferWrites: (ee, Pe) => ee.getUint32(Pe + 80, !0),
        glBufferBytes: (ee, Pe) => ee.getUint32(Pe + 84, !0),
        glTextureUploads: (ee, Pe) => ee.getUint32(Pe + 88, !0),
        glTextureBytes: (ee, Pe) => ee.getUint32(Pe + 92, !0),
        glPrograms: (ee, Pe) => ee.getUint32(Pe + 96, !0),
        glTextureBinds: (ee, Pe) => ee.getUint32(Pe + 100, !0)
      },
      NN = {
        BYTES: 16,
        fov: (ee, Pe) => ee.getFloat32(Pe + 0, !0),
        baseFov: (ee, Pe) => ee.getFloat32(Pe + 4, !0),
        aspect: (ee, Pe) => ee.getFloat32(Pe + 8, !0),
        bodyHeading: (ee, Pe) => ee.getFloat32(Pe + 12, !0)
      },
      MN = {
        BYTES: 32,
        eye: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        heading: (ee, Pe) => ee.getFloat32(Pe + 24, !0),
        pitch: (ee, Pe) => ee.getFloat32(Pe + 28, !0)
      },
      qN = {
        BYTES: 56,
        feet: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
        eyeHeight: (ee, Pe) => ee.getFloat32(Pe + 24, !0),
        heading: (ee, Pe) => ee.getFloat32(Pe + 28, !0),
        headingIsDrawn: (ee, Pe) => ee.getUint32(Pe + 32, !0),
        pitch: (ee, Pe) => ee.getFloat32(Pe + 36, !0),
        lookHeading: (ee, Pe) => ee.getFloat32(Pe + 40, !0),
        armourWorn: (ee, Pe) => ee.getUint32(Pe + 44, !0),
        opacity: (ee, Pe) => ee.getFloat32(Pe + 48, !0)
      },
      yN = 32,
      YN = 63,
      tN = {
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function lN(ee, Pe, Ne, Me, qe) {
      var ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De;
      switch (ee) {
        case 32:
          return 4 === Me && (null === (ye = qe.tickEnd) || void 0 === ye || ye.call(qe, HP.tR(Pe, Ne)), !0);
        case 33:
          return 12 === Me && (null === (Ye = qe.entitySpawned) || void 0 === Ye || Ye.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
        case 34:
          return 12 === Me && (null === (te = qe.entityDespawned) || void 0 === te || te.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
        case 39:
          return !(Me < 20) && (null === (le = qe.changeBlockFail) || void 0 === le || le.call(qe, dP.pos(Pe, Ne, 0), dP.pos(Pe, Ne, 1), dP.pos(Pe, Ne, 2), dP.actual(Pe, Ne), dP.dataLen(Pe, Ne), Ne + 20, Me - 20), !0);
        case 46:
          return 0 === Me && (null === (se = qe.changeBlockFailEnd) || void 0 === se || se.call(qe), !0);
        case 48:
          return 20 === Me && (null === (Qe = qe.inventoryEvent) || void 0 === Qe || Qe.call(qe, VP.what(Pe, Ne), VP.value(Pe, Ne), VP.pos(Pe, Ne, 0), VP.pos(Pe, Ne, 1), VP.pos(Pe, Ne, 2), VP.block(Pe, Ne)), !0);
        case 49:
          return 4 === Me && (null === (xe = qe.heldItemChanged) || void 0 === xe || xe.call(qe, FP.item(Pe, Ne), FP.slot(Pe, Ne)), !0);
        case 50:
          return 16 === Me && (null === (Re = qe.shotDamage) || void 0 === Re || Re.call(qe, SP.target(Pe, Ne), SP.damage(Pe, Ne), SP.distance(Pe, Ne), SP.crit(Pe, Ne)), !0);
        case 51:
          return !(Me < 4) && (null === (Le = qe.enchantOffer) || void 0 === Le || Le.call(qe, ZP.slot(Pe, Ne), Ne + 4, Me - 4), !0);
        case 52:
          return !(Me < 20) && (null === (me = qe.uiEvent) || void 0 === me || me.call(qe, jP.what(Pe, Ne), jP.value(Pe, Ne), jP.pos(Pe, Ne, 0), jP.pos(Pe, Ne, 1), jP.pos(Pe, Ne, 2), jP.block(Pe, Ne), Ne + 20, Me - 20), !0);
        case 53:
          return 12 === Me && (null === (he = qe.entityInfoChanged) || void 0 === he || he.call(qe, KP.serverId(Pe, Ne), KP.index(Pe, Ne), KP.what(Pe, Ne)), !0);
        case 55:
          return 24 === Me && (null === (ue = qe.chunkSlot) || void 0 === ue || ue.call(qe, zP.cx(Pe, Ne), zP.cy(Pe, Ne), zP.cz(Pe, Ne), zP.slot(Pe, Ne), zP.generation(Pe, Ne), zP.flags(Pe, Ne)), !0);
        case 40:
          return 44 === Me && (null === (He = qe.playSound) || void 0 === He || He.call(qe, WP.pos(Pe, Ne, 0), WP.pos(Pe, Ne, 1), WP.pos(Pe, Ne, 2), WP.sound(Pe, Ne), WP.flags(Pe, Ne), WP.handle(Pe, Ne), WP.volume(Pe, Ne), WP.rate(Pe, Ne), WP.refDist(Pe, Ne)), !0);
        case 41:
          return 28 === Me && (null === (Xe = qe.soundPos) || void 0 === Xe || Xe.call(qe, kP.pos(Pe, Ne, 0), kP.pos(Pe, Ne, 1), kP.pos(Pe, Ne, 2), kP.handle(Pe, Ne)), !0);
        case 42:
          return 16 === Me && (null === (de = qe.soundSet) || void 0 === de || de.call(qe, DP.handle(Pe, Ne), DP.volume(Pe, Ne), DP.rate(Pe, Ne), DP.refDist(Pe, Ne)), !0);
        case 43:
          return 12 === Me && (null === (Ve = qe.soundFade) || void 0 === Ve || Ve.call(qe, JP.handle(Pe, Ne), JP.to(Pe, Ne), JP.ms(Pe, Ne), JP.flags(Pe, Ne)), !0);
        case 44:
          return 4 === Me && (null === (Fe = qe.soundStop) || void 0 === Fe || Fe.call(qe, vP.handle(Pe, Ne)), !0);
        case 45:
          return 0 === Me && (null === (Se = qe.soundReset) || void 0 === Se || Se.call(qe), !0);
        case 56:
          return 8 === Me && (null === (Ze = qe.replayFailed) || void 0 === Ze || Ze.call(qe, pP.reason(Pe, Ne), pP.code(Pe, Ne), pP.version(Pe, Ne)), !0);
        case 57:
          return !(Me < 4) && (null === (je = qe.replayOption) || void 0 === je || je.call(qe, AP.key(Pe, Ne), AP.tag(Pe, Ne), Ne + 4, Me - 4), !0);
        case 58:
          return 16 === Me && (null === (Ke = qe.replayFilePart) || void 0 === Ke || Ke.call(qe, nP.save(Pe, Ne), nP.index(Pe, Ne), nP.ptr(Pe, Ne), nP.len(Pe, Ne)), !0);
        case 59:
          return 16 === Me && (null === (ze = qe.replayFileReady) || void 0 === ze || ze.call(qe, UP.save(Pe, Ne), UP.kind(Pe, Ne), UP.parts(Pe, Ne), UP.bytes(Pe, Ne)), !0);
        case 60:
          return !(Me < 4) && (null === (We = qe.replayOpened) || void 0 === We || We.call(qe, wP.totalTicks(Pe, Ne), Ne + 4, Me - 4), !0);
        case 61:
          return !(Me < 24) && (null === (ke = qe.replayUiEvent) || void 0 === ke || ke.call(qe, EP.what(Pe, Ne), EP.int(Pe, Ne), EP.x(Pe, Ne), EP.y(Pe, Ne), Ne + 24, Me - 24), !0);
        case 62:
          return 8 === Me && (null === (De = qe.recorderEvent) || void 0 === De || De.call(qe, TP.what(Pe, Ne), TP.kind(Pe, Ne), TP.save(Pe, Ne)), !0);
        default:
          return !1
      }
    }
    const sN = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      SetLavaLights: 400,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let QN = new Uint8Array(0);

    function xN(ee) {
      return QN.buffer !== ee.buffer && (QN = new Uint8Array(ee.buffer)), QN
    }

    function RN(ee, Pe, Ne) {
      const Me = ee.bx(66, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint8(Me + 0, Ne), !0
    }

    function LN(ee, Pe, Ne) {
      const Me = ee.bx(67, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function mN(ee, Pe, Ne) {
      const Me = ee.bx(68, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint8(Me + 0, Ne), !0
    }

    function hN(ee, Pe, Ne, Me) {
      const qe = ee.bx(69, Pe, 4 + Me.length);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
    }

    function uN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(128, Pe, 4 + qe.length);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setUint8(ye + 0, Ne), Ye.setUint16(ye + 2, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 4), !0
    }

    function HN(ee, Pe, Ne) {
      const Me = ee.bx(131, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setInt32(Me + 0, Ne, !0), !0
    }

    function XN(ee, Pe, Ne) {
      const Me = ee.bx(132, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function dN(ee, Pe, Ne) {
      const Me = ee.bx(133, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function VN(ee, Pe, Ne) {
      const Me = ee.bx(144, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint8(Me + 0, Ne), !0
    }

    function FN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(145, Pe, 12);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), Ye.setInt32(ye + 8, qe, !0), !0
    }

    function SN(ee, Pe, Ne, Me) {
      const qe = ee.bx(256, Pe, 4 + Me.length);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setUint16(qe + 0, Ne, !0), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
    }

    function ZN(ee, Pe, Ne) {
      const Me = ee.bx(258, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint8(Me + 0, Ne), !0
    }

    function jN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      const se = ee.bx(320, Pe, 48 + le.length);
      if (se < 0) return !1;
      const Qe = ee.view;
      Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint16(se + 6, qe, !0), Qe.setUint32(se + 8, ye, !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
      return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
    }

    function KN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      const se = ee.bx(321, Pe, 48 + le.length);
      if (se < 0) return !1;
      const Qe = ee.view;
      Qe.setUint32(se + 0, Ne, !0), Qe.setInt32(se + 4, Me, !0), Qe.setUint16(se + 8, qe, !0), Qe.setUint16(se + 10, ye, !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
      return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
    }

    function zN(ee, Pe, Ne, Me, qe, ye, Ye) {
      const te = ee.bx(322, Pe, 44 + Ye.length);
      if (te < 0) return !1;
      const le = ee.view;
      le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
      for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
      for (let se = 0; se < 3; se++) le.setFloat32(te + 32 + 4 * se, ye[se], !0);
      return xN(le).set(Ye, le.byteOffset + te + 44), !0
    }

    function WN(ee, Pe, Ne) {
      const Me = ee.bx(323, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function kN(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(324, Pe, 32 + ye.length);
      if (Ye < 0) return !1;
      const te = ee.view;
      te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0);
      for (let le = 0; le < 3; le++) te.setFloat64(Ye + 8 + 8 * le, qe[le], !0);
      return xN(te).set(ye, te.byteOffset + Ye + 32), !0
    }

    function DN(ee, Pe) {
      return !(ee.bx(325, Pe, 0) < 0)
    }

    function JN(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(384, Pe, 16);
      if (Ye < 0) return !1;
      const te = ee.view;
      return te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0), te.setFloat32(Ye + 8, qe, !0), te.setFloat32(Ye + 12, ye, !0), !0
    }

    function vN(ee, Pe, Ne, Me, qe, ye, Ye) {
      const te = ee.bx(385, Pe, 36 + Ye.length);
      if (te < 0) return !1;
      const le = ee.view;
      le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
      for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
      return le.setUint32(te + 32, ye, !0), xN(le).set(Ye, le.byteOffset + te + 36), !0
    }

    function pN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      const se = ee.bx(386, Pe, 56 + le.length);
      if (se < 0) return !1;
      const Qe = ee.view;
      Qe.setUint32(se + 0, Ne, !0), Qe.setUint8(se + 4, Me);
      for (let xe = 0; xe < 4; xe++) Qe.setFloat32(se + 8 + 4 * xe, qe[xe], !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 24 + 8 * xe, ye[xe], !0);
      return Qe.setUint32(se + 48, Ye, !0), Qe.setUint32(se + 52, te, !0), xN(Qe).set(le, Qe.byteOffset + se + 56), !0
    }

    function AN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
      const se = ee.bx(387, Pe, 56);
      if (se < 0) return !1;
      const Qe = ee.view;
      Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint8(se + 6, qe);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 8 + 8 * xe, ye[xe], !0);
      for (let xe = 0; xe < 2; xe++) Qe.setFloat32(se + 32 + 4 * xe, Ye[xe], !0);
      Qe.setFloat32(se + 40, te, !0);
      for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 44 + 4 * xe, le[xe], !0);
      return !0
    }

    function nN(ee, Pe, Ne) {
      const Me = ee.bx(388, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function UN(ee, Pe, Ne, Me) {
      const qe = ee.bx(389, Pe, 8);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
    }

    function wN(ee, Pe, Ne, Me) {
      const qe = ee.bx(390, Pe, 8);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
    }

    function EN(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(391, Pe, 12);
      if (Ye < 0) return !1;
      const te = ee.view;
      return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint8(Ye + 8, qe), te.setUint8(Ye + 9, ye), !0
    }

    function TN(ee, Pe, Ne) {
      const Me = ee.bx(392, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function oN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(393, Pe, 12);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint16(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
    }

    function gN(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re) {
      const Le = ee.bx(394, Pe, 60 + Re.length);
      if (Le < 0) return !1;
      const me = ee.view;
      me.setUint32(Le + 0, Ne, !0), me.setUint16(Le + 4, Me, !0), me.setUint8(Le + 6, qe), me.setUint8(Le + 7, ye);
      for (let he = 0; he < 3; he++) me.setFloat64(Le + 8 + 8 * he, Ye[he], !0);
      me.setFloat32(Le + 32, te, !0), me.setInt32(Le + 36, le, !0);
      for (let he = 0; he < 3; he++) me.setFloat32(Le + 40 + 4 * he, se[he], !0);
      return me.setFloat32(Le + 52, Qe, !0), me.setFloat32(Le + 56, xe, !0), xN(me).set(Re, me.byteOffset + Le + 60), !0
    }

    function GN(ee, Pe, Ne) {
      const Me = ee.bx(398, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setUint32(Me + 0, Ne, !0), !0
    }

    function rN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(399, Pe, 12);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint32(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
    }

    function BN(ee, Pe, Ne) {
      const Me = ee.bx(400, Pe, 128);
      if (Me < 0) return !1;
      const qe = ee.view;
      for (let ye = 0; ye < 32; ye++) qe.setFloat32(Me + 0 + 4 * ye, Ne[ye], !0);
      return !0
    }

    function CN(ee, Pe, Ne) {
      const Me = ee.bx(448, Pe, 4);
      if (Me < 0) return !1;
      return ee.view.setFloat32(Me + 0, Ne, !0), !0
    }

    function fN(ee, Pe, Ne, Me) {
      const qe = ee.bx(450, Pe, 12);
      if (qe < 0) return !1;
      const ye = ee.view;
      for (let Ye = 0; Ye < 2; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
      return ye.setUint8(qe + 8, Me), !0
    }

    function IN(ee, Pe, Ne, Me) {
      const qe = ee.bx(452, Pe, 8);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
    }

    function iN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(454, Pe, 4);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setUint8(ye + 0, Ne), Ye.setUint8(ye + 1, Me), Ye.setUint8(ye + 2, qe), !0
    }

    function ON(ee, Pe, Ne, Me) {
      const qe = ee.bx(455, Pe, 40);
      if (qe < 0) return !1;
      const ye = ee.view;
      for (let Ye = 0; Ye < 9; Ye++) ye.setInt32(qe + 0 + 4 * Ye, Ne[Ye], !0);
      return ye.setUint32(qe + 36, Me, !0), !0
    }

    function cN(ee, Pe, Ne, Me) {
      const qe = ee.bx(456, Pe, 8);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
    }

    function aN(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(457, Pe, 16);
      if (ye < 0) return !1;
      const Ye = ee.view;
      for (let te = 0; te < 3; te++) Ye.setInt32(ye + 0 + 4 * te, Ne[te], !0);
      for (let te = 0; te < 3; te++) Ye.setInt8(ye + 12 + 1 * te, Me[te]);
      return Ye.setUint8(ye + 15, qe), !0
    }

    function bN(ee, Pe, Ne, Me) {
      const qe = ee.bx(458, Pe, 16);
      if (qe < 0) return !1;
      const ye = ee.view;
      for (let Ye = 0; Ye < 3; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
      return ye.setFloat32(qe + 12, Me, !0), !0
    }

    function eM(ee, Pe, Ne, Me) {
      const qe = ee.bx(530, Pe, 4 + Me.length);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
    }

    function PM(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(531, Pe, 12 + ye.length);
      if (Ye < 0) return !1;
      const te = ee.view;
      return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
    }

    function NM(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(532, Pe, 12 + ye.length);
      if (Ye < 0) return !1;
      const te = ee.view;
      return te.setInt32(Ye + 0, Ne, !0), te.setInt32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
    }

    function MM(ee, Pe, Ne, Me, qe) {
      const ye = ee.bx(533, Pe, 8 + qe.length);
      if (ye < 0) return !1;
      const Ye = ee.view;
      return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 8), !0
    }

    function qM(ee, Pe) {
      return !(ee.bx(576, Pe, 0) < 0)
    }

    function yM(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.bx(577, Pe, 36 + ye.length);
      if (Ye < 0) return !1;
      const te = ee.view;
      te.setUint8(Ye + 0, Ne);
      for (let le = 0; le < 16; le++) te.setUint8(Ye + 4 + 1 * le, Me[le]);
      for (let le = 0; le < 16; le++) te.setUint8(Ye + 20 + 1 * le, qe[le]);
      return xN(te).set(ye, te.byteOffset + Ye + 36), !0
    }

    function YM(ee, Pe, Ne, Me) {
      const qe = ee.bx(578, Pe, 4 + Me.length);
      if (qe < 0) return !1;
      const ye = ee.view;
      return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
    }

    function tM(ee, Pe, Ne, Me, qe, ye, Ye, te) {
      const le = ee.bx(579, Pe, 36);
      if (le < 0) return !1;
      const se = ee.view;
      return se.setFloat64(le + 0, Ne, !0), se.setFloat64(le + 8, Me, !0), se.setFloat64(le + 16, qe, !0), se.setFloat64(le + 24, ye, !0), se.setUint16(le + 32, Ye, !0), se.setUint8(le + 34, te), !0
    }
    class lM {
      constructor(ee, Pe) {
        this.core = ee, this.afterCall = Pe
      }
      canModify(ee, Pe, Ne) {
        const Me = this.core.U_(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      terrainBlocked(ee, Pe, Ne, Me, qe) {
        const ye = this.core.uPe(ee, Pe, Ne, Me, qe);
        return this.afterCall(), ye
      }
      KR(ee, Pe, Ne, Me) {
        const qe = this.core.Hh(ee, Pe, Ne, Me);
        return this.afterCall(), qe
      }
      blockData(ee, Pe, Ne) {
        const Me = this.core.v_(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      cameraSweep(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = this.core.A_(ee, Pe, Ne, Me, qe, ye, Ye);
        return this.afterCall(), te
      }
      hasServerTarget(ee) {
        const Pe = this.core.Yee(ee);
        return this.afterCall(), Pe
      }
      entityInteractable(ee) {
        const Pe = this.core.Z2(ee);
        return this.afterCall(), Pe
      }
      entityCrouching(ee) {
        const Pe = this.core.G9(ee);
        return this.afterCall(), Pe
      }
      entityDrawn(ee) {
        const Pe = this.core.i9(ee);
        return this.afterCall(), Pe
      }
      predictServerPosition(ee, Pe, Ne, Me) {
        const qe = this.core.Dee(ee, Pe, Ne, Me);
        return this.afterCall(), qe
      }
      setOtherEntitySetting(ee, Pe, Ne) {
        const Me = this.core.NPe(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      entityInfoBatch(ee) {
        const Pe = this.core.R7(ee);
        return this.afterCall(), Pe
      }
      entityName(ee) {
        const Pe = this.core.H0(ee);
        return this.afterCall(), Pe
      }
      hasEffect(ee, Pe) {
        const Ne = this.core.yee(ee, Pe);
        return this.afterCall(), Ne
      }
      scratchPtr() {
        const ee = this.core.ree();
        return this.afterCall(), ee
      }
      invSwap(ee, Pe) {
        const Ne = this.core.uee(ee, Pe);
        return this.afterCall(), Ne
      }
      invMove(ee, Pe, Ne) {
        const Me = this.core.Ree(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      invQuickMove(ee, Pe, Ne, Me) {
        const qe = this.core.Lee(ee, Pe, Ne, Me);
        return this.afterCall(), qe
      }
      invRemove(ee, Pe, Ne) {
        const Me = this.core.mee(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      invEnchant(ee, Pe, Ne, Me, qe) {
        const ye = this.core.Qee(ee, Pe, Ne, Me, qe);
        return this.afterCall(), ye
      }
      craft(ee, Pe, Ne) {
        const Me = this.core.craft(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      salvage(ee, Pe, Ne) {
        const Me = this.core.salvage(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      selectSlot(ee) {
        const Pe = this.core.Cee(ee);
        return this.afterCall(), Pe
      }
      closeChest() {
        const ee = this.core.T_();
        return this.afterCall(), ee
      }
      itemAttributesBatch(ee) {
        const Pe = this.core.Xee(ee);
        return this.afterCall(), Pe
      }
      itemNames() {
        const ee = this.core.nD();
        return this.afterCall(), ee
      }
      blockProps() {
        const ee = this.core.p_();
        return this.afterCall(), ee
      }
      itemProps() {
        const ee = this.core.Vee();
        return this.afterCall(), ee
      }
      salvageRecipe(ee) {
        const Pe = this.core.Gee(ee);
        return this.afterCall(), Pe
      }
      craftingView(ee, Pe, Ne) {
        const Me = this.core.f_(ee, Pe, Ne);
        return this.afterCall(), Me
      }
      directorView() {
        const ee = this.core.I6();
        return this.afterCall(), ee
      }
      directorDefaultPose() {
        const ee = this.core.i_();
        return this.afterCall(), ee
      }
      directorEntity(ee) {
        const Pe = this.core.H6(ee);
        return this.afterCall(), Pe
      }
      directorPose(ee, Pe, Ne, Me, qe, ye) {
        const Ye = this.core.w6(ee, Pe, Ne, Me, qe, ye);
        return this.afterCall(), Ye
      }
      passTimings(ee) {
        const Pe = this.core.Kee(ee);
        return this.afterCall(), Pe
      }
      drawCensus() {
        const ee = this.core.J9();
        return this.afterCall(), ee
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);