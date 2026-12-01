export const id = 319;
export const ids = [319];
export const modules = {
  43585: (ee, Me, Pe) => {
    Pe.d(Me, {
      $c: () => Oe,
      $d: () => Te,
      $f: () => ZP,
      Ac: () => pM,
      Ae: () => qP,
      Af: () => EB,
      B: () => xM,
      Bc: () => BM,
      Bd: () => Ge,
      C: () => He,
      Cb: () => PP,
      D: () => zM,
      Db: () => MP,
      Dc: () => KM,
      De: () => XP,
      E: () => ke,
      Ef: () => eB,
      Fd: () => dM,
      Gb: () => iM,
      Gc: () => ne,
      Gd: () => Fe,
      Ge: () => GP,
      Hd: () => Ue,
      Hf: () => PB,
      I: () => fM,
      If: () => tP,
      Jb: () => QM,
      Jc: () => gM,
      Jd: () => OM,
      K: () => Ae,
      Kb: () => fe,
      Ke: () => lP,
      L: () => oe,
      Lc: () => FM,
      Ld: () => qM,
      Lf: () => MB,
      M: () => ae,
      Mb: () => Re,
      Me: () => sP,
      Nf: () => BB,
      Ob: () => uM,
      Oc: () => PM,
      Of: () => cP,
      Pc: () => ve,
      Pd: () => We,
      Q: () => TM,
      Qc: () => Se,
      Qe: () => JP,
      R: () => ie,
      Rb: () => je,
      Re: () => CP,
      Rf: () => IP,
      Sf: () => OP,
      T: () => xe,
      Tb: () => eP,
      Tc: () => Be,
      Td: () => kM,
      Ud: () => cM,
      Vb: () => we,
      Vc: () => be,
      Vd: () => WM,
      Ve: () => wP,
      Vf: () => jP,
      W: () => QB,
      Wb: () => he,
      Xb: () => se,
      Xf: () => yP,
      Y: () => tM,
      Yb: () => MM,
      Yf: () => LP,
      Zc: () => NM,
      Zd: () => eM,
      Ze: () => TP,
      _d: () => te,
      _e: () => YP,
      ab: () => ce,
      ac: () => mM,
      bd: () => me,
      bf: () => WP,
      c: () => Ee,
      cf: () => NB,
      cg: () => mP,
      dc: () => ze,
      dd: () => de,
      de: () => re,
      eb: () => sM,
      fe: () => Ke,
      g: () => Ne,
      gc: () => Je,
      ge: () => FP,
      gf: () => bP,
      gg: () => VP,
      hd: () => EP,
      ib: () => hM,
      ic: () => EM,
      j: () => De,
      jb: () => pe,
      jf: () => aP,
      jg: () => DP,
      kc: () => ue,
      ke: () => fB,
      lb: () => jM,
      lc: () => Ze,
      ld: () => NP,
      le: () => hP,
      lg: () => SP,
      n: () => ye,
      nd: () => Ie,
      ne: () => RP,
      nf: () => vP,
      ob: () => Le,
      pc: () => UM,
      pg: () => zP,
      q: () => gP,
      qe: () => rP,
      qf: () => oP,
      qg: () => uP,
      r: () => QP,
      rd: () => le,
      sb: () => BP,
      se: () => xP,
      tc: () => ge,
      tg: () => HP,
      uf: () => AP,
      v: () => Qe,
      vd: () => Xe,
      ve: () => iP,
      vg: () => kP,
      wb: () => fP,
      wc: () => HM,
      xe: () => pP,
      xf: () => nP,
      y: () => YM,
      yc: () => Ye,
      yd: () => Ve,
      zb: () => Ce,
      zc: () => qe,
      zg: () => dP
    });
    const Be = -2147483648,
      fe = 12,
      Ee = 12,
      Ne = 4095,
      Qe = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      Fe = {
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
      ge = {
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
      Ue = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      Ke = {
        Alive: 16
      },
      ke = 32,
      ie = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      de = {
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
      me = 4294967295,
      Oe = 0,
      Re = 4294967295,
      ue = 4,
      Ze = 123,
      Se = -2147483648,
      re = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      Ie = 51,
      De = 5,
      be = 4294967295,
      ve = 4294967295,
      ne = 128,
      Ae = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      ae = 16,
      oe = 255,
      we = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      Je = {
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
      Xe = {
        Hotbar: 256,
        Drop: 257
      },
      le = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Ge = {
        Rate: 0,
        Gyro: 1
      },
      Ve = {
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
      ye = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      Le = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      Ce = {
        LookPointed: 1,
        Held: 2
      },
      We = 3,
      Ye = {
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
      Te = {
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
      xe = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      He = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      qe = {
        Stackable: 1
      },
      ze = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      pe = {
        Detail: 1,
        RoomForOne: 2
      },
      ce = {
        HaveIngredients: 1,
        Listed: 2
      },
      je = {
        HasOpts: 1
      },
      se = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      he = {
        Up: 1,
        Down: 2
      },
      te = {
        TwoD: 1,
        Loop: 2
      },
      eM = {
        StopAfter: 1
      },
      MM = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      PM = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      BM = 255,
      fM = 65535,
      EM = 255,
      NM = 65535,
      QM = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      FM = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      gM = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      UM = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      KM = 4294967295,
      kM = 4294967295,
      iM = 255,
      dM = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      mM = {
        critical: 123
      },
      OM = 4294967295,
      RM = {
        BYTES: 4,
        IK: (ee, Me) => ee.getUint32(Me + 0, !0)
      },
      uM = {
        BYTES: 12,
        serverId: (ee, Me) => ee.getInt32(Me + 0, !0),
        index: (ee, Me) => ee.getUint32(Me + 4, !0),
        kind: (ee, Me) => ee.getUint16(Me + 8, !0)
      },
      ZM = {
        BYTES: 20,
        pos: (ee, Me, Pe) => ee.getInt32(Me + 0 + 4 * Pe, !0),
        actual: (ee, Me) => ee.getUint32(Me + 12, !0),
        dataLen: (ee, Me) => ee.getUint32(Me + 16, !0)
      },
      SM = {
        BYTES: 20,
        what: (ee, Me) => ee.getUint8(Me + 0),
        value: (ee, Me) => ee.getInt16(Me + 2, !0),
        pos: (ee, Me, Pe) => ee.getInt32(Me + 4 + 4 * Pe, !0),
        block: (ee, Me) => ee.getUint32(Me + 16, !0)
      },
      rM = {
        BYTES: 4,
        item: (ee, Me) => ee.getUint16(Me + 0, !0),
        slot: (ee, Me) => ee.getUint8(Me + 2)
      },
      IM = {
        BYTES: 16,
        target: (ee, Me) => ee.getInt32(Me + 0, !0),
        damage: (ee, Me) => ee.getFloat32(Me + 4, !0),
        distance: (ee, Me) => ee.getFloat32(Me + 8, !0),
        crit: (ee, Me) => ee.getUint8(Me + 12)
      },
      DM = {
        BYTES: 4,
        slot: (ee, Me) => ee.getUint16(Me + 0, !0)
      },
      bM = {
        BYTES: 20,
        what: (ee, Me) => ee.getUint8(Me + 0),
        value: (ee, Me) => ee.getInt16(Me + 2, !0),
        pos: (ee, Me, Pe) => ee.getInt32(Me + 4 + 4 * Pe, !0),
        block: (ee, Me) => ee.getUint32(Me + 16, !0)
      },
      vM = {
        BYTES: 12,
        serverId: (ee, Me) => ee.getInt32(Me + 0, !0),
        index: (ee, Me) => ee.getUint32(Me + 4, !0),
        what: (ee, Me) => ee.getUint16(Me + 8, !0)
      },
      nM = {
        BYTES: 24,
        cx: (ee, Me) => ee.getInt32(Me + 0, !0),
        cy: (ee, Me) => ee.getInt32(Me + 4, !0),
        cz: (ee, Me) => ee.getInt32(Me + 8, !0),
        slot: (ee, Me) => ee.getUint32(Me + 12, !0),
        generation: (ee, Me) => ee.getUint32(Me + 16, !0),
        flags: (ee, Me) => ee.getUint32(Me + 20, !0)
      },
      AM = {
        BYTES: 44,
        pos: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        sound: (ee, Me) => ee.getUint16(Me + 24, !0),
        flags: (ee, Me) => ee.getUint16(Me + 26, !0),
        handle: (ee, Me) => ee.getUint32(Me + 28, !0),
        volume: (ee, Me) => ee.getFloat32(Me + 32, !0),
        rate: (ee, Me) => ee.getFloat32(Me + 36, !0),
        refDist: (ee, Me) => ee.getFloat32(Me + 40, !0)
      },
      aM = {
        BYTES: 28,
        pos: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        handle: (ee, Me) => ee.getUint32(Me + 24, !0)
      },
      oM = {
        BYTES: 16,
        handle: (ee, Me) => ee.getUint32(Me + 0, !0),
        volume: (ee, Me) => ee.getFloat32(Me + 4, !0),
        rate: (ee, Me) => ee.getFloat32(Me + 8, !0),
        refDist: (ee, Me) => ee.getFloat32(Me + 12, !0)
      },
      wM = {
        BYTES: 12,
        handle: (ee, Me) => ee.getUint32(Me + 0, !0),
        to: (ee, Me) => ee.getFloat32(Me + 4, !0),
        ms: (ee, Me) => ee.getUint16(Me + 8, !0),
        flags: (ee, Me) => ee.getUint16(Me + 10, !0)
      },
      JM = {
        BYTES: 4,
        handle: (ee, Me) => ee.getUint32(Me + 0, !0)
      },
      XM = {
        BYTES: 8,
        reason: (ee, Me) => ee.getUint8(Me + 0),
        code: (ee, Me) => ee.getUint8(Me + 1),
        version: (ee, Me) => ee.getUint32(Me + 4, !0)
      },
      lM = {
        BYTES: 4,
        key: (ee, Me) => ee.getUint8(Me + 0),
        tag: (ee, Me) => ee.getUint8(Me + 1)
      },
      GM = {
        BYTES: 16,
        save: (ee, Me) => ee.getUint32(Me + 0, !0),
        index: (ee, Me) => ee.getUint32(Me + 4, !0),
        ptr: (ee, Me) => ee.getUint32(Me + 8, !0),
        len: (ee, Me) => ee.getUint32(Me + 12, !0)
      },
      VM = {
        BYTES: 16,
        save: (ee, Me) => ee.getUint32(Me + 0, !0),
        kind: (ee, Me) => ee.getUint8(Me + 4),
        parts: (ee, Me) => ee.getUint32(Me + 8, !0),
        bytes: (ee, Me) => ee.getUint32(Me + 12, !0)
      },
      yM = {
        BYTES: 4,
        totalTicks: (ee, Me) => ee.getUint32(Me + 0, !0)
      },
      LM = {
        BYTES: 24,
        what: (ee, Me) => ee.getUint8(Me + 0),
        int: (ee, Me) => ee.getInt32(Me + 4, !0),
        x: (ee, Me) => ee.getFloat64(Me + 8, !0),
        y: (ee, Me) => ee.getFloat64(Me + 16, !0)
      },
      CM = {
        BYTES: 8,
        what: (ee, Me) => ee.getUint8(Me + 0),
        kind: (ee, Me) => ee.getUint8(Me + 1),
        save: (ee, Me) => ee.getUint32(Me + 4, !0)
      },
      WM = {
        BYTES: 4,
        lN: (ee, Me) => ee.getUint16(Me + 0, !0)
      },
      YM = {
        BYTES: 360,
        eye: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        localPos: (ee, Me, Pe) => ee.getFloat64(Me + 24 + 8 * Pe, !0),
        eBe: (ee, Me, Pe) => ee.getFloat64(Me + 48 + 8 * Pe, !0),
        viewProj: (ee, Me, Pe) => ee.getFloat32(Me + 72 + 4 * Pe, !0),
        origin: (ee, Me, Pe) => ee.getInt32(Me + 136 + 4 * Pe, !0),
        heading: (ee, Me) => ee.getFloat32(Me + 148, !0),
        pitch: (ee, Me) => ee.getFloat32(Me + 152, !0),
        tanHalfFovX: (ee, Me) => ee.getFloat32(Me + 156, !0),
        tanHalfFovY: (ee, Me) => ee.getFloat32(Me + 160, !0),
        viewportCss: (ee, Me, Pe) => ee.getFloat32(Me + 164 + 4 * Pe, !0),
        localVel: (ee, Me, Pe) => ee.getFloat32(Me + 172 + 4 * Pe, !0),
        actionDir: (ee, Me, Pe) => ee.getFloat32(Me + 184 + 4 * Pe, !0),
        localId: (ee, Me) => ee.getInt32(Me + 196, !0),
        playerFlags: (ee, Me) => ee.getUint32(Me + 200, !0),
        targetBlock: (ee, Me, Pe) => ee.getInt32(Me + 204 + 4 * Pe, !0),
        targetAdjacent: (ee, Me, Pe) => ee.getInt32(Me + 216 + 4 * Pe, !0),
        targetBlockId: (ee, Me) => ee.getUint32(Me + 228, !0),
        targetNormal: (ee, Me, Pe) => ee.getInt8(Me + 232 + 1 * Pe),
        targetFlags: (ee, Me) => ee.getUint8(Me + 235),
        pickedEntity: (ee, Me) => ee.getInt32(Me + 236, !0),
        breakingPos: (ee, Me, Pe) => ee.getInt32(Me + 240 + 4 * Pe, !0),
        breakingProgress: (ee, Me) => ee.getFloat32(Me + 252, !0),
        eJ: (ee, Me) => ee.getUint16(Me + 256, !0),
        selectedSlot: (ee, Me) => ee.getUint8(Me + 258),
        heldFlags: (ee, Me) => ee.getUint8(Me + 259),
        heldAttrVersion: (ee, Me) => ee.getUint32(Me + 260, !0),
        inventoryVersion: (ee, Me) => ee.getUint32(Me + 264, !0),
        effectsVersion: (ee, Me) => ee.getUint32(Me + 268, !0),
        entitiesVersion: (ee, Me) => ee.getUint32(Me + 272, !0),
        entRenderPtr: (ee, Me) => ee.getUint32(Me + 276, !0),
        entCapacity: (ee, Me) => ee.getUint32(Me + 280, !0),
        frameMs: (ee, Me) => ee.getFloat32(Me + 284, !0),
        fps: (ee, Me) => ee.getFloat32(Me + 288, !0),
        entVisPtr: (ee, Me) => ee.getUint32(Me + 292, !0),
        momentumFrac: (ee, Me) => ee.getFloat32(Me + 296, !0),
        chunkSlotsPtr: (ee, Me) => ee.getUint32(Me + 300, !0),
        chunkSlotsLen: (ee, Me) => ee.getUint32(Me + 304, !0),
        walkThroughPtr: (ee, Me) => ee.getUint32(Me + 308, !0),
        walkThroughLen: (ee, Me) => ee.getUint32(Me + 312, !0),
        audioViewPtr: (ee, Me) => ee.getUint32(Me + 316, !0),
        inventoryViewPtr: (ee, Me) => ee.getUint32(Me + 320, !0),
        eventOverflowGen: (ee, Me) => ee.getUint32(Me + 324, !0),
        eventOverflowMask: (ee, Me) => ee.getUint32(Me + 328, !0),
        promptEntity: (ee, Me) => ee.getInt32(Me + 332, !0),
        replayViewPtr: (ee, Me) => ee.getUint32(Me + 336, !0),
        slotIcon: (ee, Me) => ee.getUint32(Me + 340, !0),
        localDeaths: (ee, Me) => ee.getUint32(Me + 344, !0),
        cameraFar: (ee, Me) => ee.getFloat32(Me + 348, !0),
        gliderBoostFuel: (ee, Me) => ee.getUint32(Me + 352, !0),
        interactLabel: (ee, Me) => ee.getUint16(Me + 356, !0),
        interactIcon: (ee, Me) => ee.getUint16(Me + 358, !0)
      },
      TM = {
        BYTES: 16,
        voxelsPtr: (ee, Me) => ee.getUint32(Me + 0, !0),
        version: (ee, Me) => ee.getUint32(Me + 4, !0),
        generation: (ee, Me) => ee.getUint32(Me + 8, !0),
        Gg: (ee, Me) => ee.getUint32(Me + 12, !0)
      },
      xM = {
        BYTES: 64,
        listener: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        forward: (ee, Me, Pe) => ee.getFloat32(Me + 24 + 4 * Pe, !0),
        up: (ee, Me, Pe) => ee.getFloat32(Me + 36 + 4 * Pe, !0),
        dropped: (ee, Me) => ee.getUint32(Me + 48, !0),
        unfollowed: (ee, Me) => ee.getUint32(Me + 52, !0),
        underwater: (ee, Me) => ee.getUint32(Me + 56, !0),
        waterNear: (ee, Me) => ee.getUint32(Me + 60, !0)
      },
      HM = {
        BYTES: 8,
        item: (ee, Me) => ee.getUint16(Me + 0, !0),
        amount: (ee, Me) => ee.getUint16(Me + 2, !0),
        attrVersion: (ee, Me) => ee.getUint32(Me + 4, !0)
      },
      qM = {
        BYTES: 76,
        version: (ee, Me) => ee.getUint32(Me + 0, !0),
        state: (ee, Me) => ee.getUint8(Me + 4),
        cameraMode: (ee, Me) => ee.getUint8(Me + 5),
        IK: (ee, Me) => ee.getUint32(Me + 8, !0),
        totalTicks: (ee, Me) => ee.getUint32(Me + 12, !0),
        speed: (ee, Me) => ee.getFloat32(Me + 16, !0),
        markIn: (ee, Me) => ee.getUint32(Me + 20, !0),
        markOut: (ee, Me) => ee.getUint32(Me + 24, !0),
        editVersion: (ee, Me) => ee.getUint32(Me + 28, !0),
        drops: (ee, Me, Pe) => ee.getUint32(Me + 32 + 4 * Pe, !0)
      },
      zM = {
        BYTES: 6,
        flags: (ee, Me) => ee.getUint8(Me + 0),
        harvestType: (ee, Me) => ee.getUint8(Me + 1),
        harvestLevel: (ee, Me) => ee.getUint8(Me + 2),
        attachedTop: (ee, Me) => ee.getUint16(Me + 4, !0)
      },
      pM = {
        BYTES: 3,
        flags: (ee, Me) => ee.getUint8(Me + 0),
        harvests: (ee, Me) => ee.getUint8(Me + 1),
        level: (ee, Me) => ee.getUint8(Me + 2)
      },
      cM = {
        BYTES: 12,
        item: (ee, Me) => ee.getUint32(Me + 0, !0),
        amount: (ee, Me) => ee.getFloat64(Me + 4, !0)
      },
      jM = {
        BYTES: 16,
        recipes: (ee, Me) => ee.getUint32(Me + 0, !0),
        ingredients: (ee, Me) => ee.getUint32(Me + 4, !0),
        craftAllTimes: (ee, Me) => ee.getUint32(Me + 8, !0),
        flags: (ee, Me) => ee.getUint32(Me + 12, !0)
      },
      sM = {
        BYTES: 10,
        item: (ee, Me) => ee.getUint16(Me + 0, !0),
        recipe: (ee, Me) => ee.getUint16(Me + 2, !0),
        produces: (ee, Me) => ee.getUint16(Me + 4, !0),
        requires: (ee, Me) => ee.getUint16(Me + 6, !0),
        flags: (ee, Me) => ee.getUint8(Me + 8)
      },
      hM = {
        BYTES: 4,
        amount: (ee, Me) => ee.getUint16(Me + 0, !0),
        items: (ee, Me) => ee.getUint16(Me + 2, !0)
      },
      tM = {
        BYTES: 8,
        amount: (ee, Me) => ee.getUint32(Me + 0, !0),
        item: (ee, Me) => ee.getUint16(Me + 4, !0),
        from: (ee, Me) => ee.getUint16(Me + 6, !0)
      },
      eP = {
        BYTES: 16,
        serverId: (ee, Me) => ee.getInt32(Me + 0, !0),
        len: (ee, Me) => ee.getUint32(Me + 4, !0),
        kind: (ee, Me) => ee.getUint16(Me + 8, !0),
        variation: (ee, Me) => ee.getUint16(Me + 10, !0),
        pose: (ee, Me) => ee.getUint8(Me + 12),
        meta: (ee, Me) => ee.getUint8(Me + 13),
        mesh: (ee, Me) => ee.getUint8(Me + 14),
        flags: (ee, Me) => ee.getUint8(Me + 15)
      },
      MP = {
        BYTES: 104,
        terrainOpaque: (ee, Me) => ee.getUint32(Me + 0, !0),
        terrainTransparent: (ee, Me) => ee.getUint32(Me + 4, !0),
        terrainPack: (ee, Me) => ee.getUint32(Me + 8, !0),
        earthSky: (ee, Me) => ee.getUint32(Me + 12, !0),
        skyMeshes: (ee, Me) => ee.getUint32(Me + 16, !0),
        regular: (ee, Me) => ee.getUint32(Me + 20, !0),
        thin: (ee, Me) => ee.getUint32(Me + 24, !0),
        line: (ee, Me) => ee.getUint32(Me + 28, !0),
        text: (ee, Me) => ee.getUint32(Me + 32, !0),
        particles: (ee, Me) => ee.getUint32(Me + 36, !0),
        terrainParts: (ee, Me) => ee.getUint32(Me + 40, !0),
        terrainCompiling: (ee, Me) => ee.getUint32(Me + 44, !0),
        ringCopiesMax: (ee, Me) => ee.getUint32(Me + 48, !0),
        ringBusyWrites: (ee, Me) => ee.getUint32(Me + 52, !0),
        glCalls: (ee, Me) => ee.getUint32(Me + 56, !0),
        glDraws: (ee, Me) => ee.getUint32(Me + 60, !0),
        glBufferBinds: (ee, Me) => ee.getUint32(Me + 64, !0),
        glRangeBinds: (ee, Me) => ee.getUint32(Me + 68, !0),
        glAttributes: (ee, Me) => ee.getUint32(Me + 72, !0),
        glUniforms: (ee, Me) => ee.getUint32(Me + 76, !0),
        glBufferWrites: (ee, Me) => ee.getUint32(Me + 80, !0),
        glBufferBytes: (ee, Me) => ee.getUint32(Me + 84, !0),
        glTextureUploads: (ee, Me) => ee.getUint32(Me + 88, !0),
        glTextureBytes: (ee, Me) => ee.getUint32(Me + 92, !0),
        glPrograms: (ee, Me) => ee.getUint32(Me + 96, !0),
        glTextureBinds: (ee, Me) => ee.getUint32(Me + 100, !0)
      },
      PP = {
        BYTES: 16,
        fov: (ee, Me) => ee.getFloat32(Me + 0, !0),
        baseFov: (ee, Me) => ee.getFloat32(Me + 4, !0),
        aspect: (ee, Me) => ee.getFloat32(Me + 8, !0),
        bodyHeading: (ee, Me) => ee.getFloat32(Me + 12, !0)
      },
      BP = {
        BYTES: 32,
        eye: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        heading: (ee, Me) => ee.getFloat32(Me + 24, !0),
        pitch: (ee, Me) => ee.getFloat32(Me + 28, !0)
      },
      fP = {
        BYTES: 48,
        feet: (ee, Me, Pe) => ee.getFloat64(Me + 0 + 8 * Pe, !0),
        eyeHeight: (ee, Me) => ee.getFloat32(Me + 24, !0),
        heading: (ee, Me) => ee.getFloat32(Me + 28, !0),
        headingIsDrawn: (ee, Me) => ee.getUint32(Me + 32, !0),
        pitch: (ee, Me) => ee.getFloat32(Me + 36, !0),
        lookHeading: (ee, Me) => ee.getFloat32(Me + 40, !0),
        armourWorn: (ee, Me) => ee.getUint32(Me + 44, !0)
      },
      EP = 32,
      NP = 63,
      QP = {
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

    function FP(ee, Me, Pe, Be, fe) {
      var Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe;
      switch (ee) {
        case 32:
          return 4 === Be && (null === (Ee = fe.tickEnd) || void 0 === Ee || Ee.call(fe, RM.IK(Me, Pe)), !0);
        case 33:
          return 12 === Be && (null === (Ne = fe.entitySpawned) || void 0 === Ne || Ne.call(fe, uM.serverId(Me, Pe), uM.index(Me, Pe), uM.kind(Me, Pe)), !0);
        case 34:
          return 12 === Be && (null === (Qe = fe.entityDespawned) || void 0 === Qe || Qe.call(fe, uM.serverId(Me, Pe), uM.index(Me, Pe), uM.kind(Me, Pe)), !0);
        case 39:
          return !(Be < 20) && (null === (Fe = fe.changeBlockFail) || void 0 === Fe || Fe.call(fe, ZM.pos(Me, Pe, 0), ZM.pos(Me, Pe, 1), ZM.pos(Me, Pe, 2), ZM.actual(Me, Pe), ZM.dataLen(Me, Pe), Pe + 20, Be - 20), !0);
        case 46:
          return 0 === Be && (null === (ge = fe.changeBlockFailEnd) || void 0 === ge || ge.call(fe), !0);
        case 48:
          return 20 === Be && (null === (Ue = fe.inventoryEvent) || void 0 === Ue || Ue.call(fe, SM.what(Me, Pe), SM.value(Me, Pe), SM.pos(Me, Pe, 0), SM.pos(Me, Pe, 1), SM.pos(Me, Pe, 2), SM.block(Me, Pe)), !0);
        case 49:
          return 4 === Be && (null === (Ke = fe.heldItemChanged) || void 0 === Ke || Ke.call(fe, rM.item(Me, Pe), rM.slot(Me, Pe)), !0);
        case 50:
          return 16 === Be && (null === (ke = fe.shotDamage) || void 0 === ke || ke.call(fe, IM.target(Me, Pe), IM.damage(Me, Pe), IM.distance(Me, Pe), IM.crit(Me, Pe)), !0);
        case 51:
          return !(Be < 4) && (null === (ie = fe.enchantOffer) || void 0 === ie || ie.call(fe, DM.slot(Me, Pe), Pe + 4, Be - 4), !0);
        case 52:
          return !(Be < 20) && (null === (de = fe.uiEvent) || void 0 === de || de.call(fe, bM.what(Me, Pe), bM.value(Me, Pe), bM.pos(Me, Pe, 0), bM.pos(Me, Pe, 1), bM.pos(Me, Pe, 2), bM.block(Me, Pe), Pe + 20, Be - 20), !0);
        case 53:
          return 12 === Be && (null === (me = fe.entityInfoChanged) || void 0 === me || me.call(fe, vM.serverId(Me, Pe), vM.index(Me, Pe), vM.what(Me, Pe)), !0);
        case 55:
          return 24 === Be && (null === (Oe = fe.chunkSlot) || void 0 === Oe || Oe.call(fe, nM.cx(Me, Pe), nM.cy(Me, Pe), nM.cz(Me, Pe), nM.slot(Me, Pe), nM.generation(Me, Pe), nM.flags(Me, Pe)), !0);
        case 40:
          return 44 === Be && (null === (Re = fe.playSound) || void 0 === Re || Re.call(fe, AM.pos(Me, Pe, 0), AM.pos(Me, Pe, 1), AM.pos(Me, Pe, 2), AM.sound(Me, Pe), AM.flags(Me, Pe), AM.handle(Me, Pe), AM.volume(Me, Pe), AM.rate(Me, Pe), AM.refDist(Me, Pe)), !0);
        case 41:
          return 28 === Be && (null === (ue = fe.soundPos) || void 0 === ue || ue.call(fe, aM.pos(Me, Pe, 0), aM.pos(Me, Pe, 1), aM.pos(Me, Pe, 2), aM.handle(Me, Pe)), !0);
        case 42:
          return 16 === Be && (null === (Ze = fe.soundSet) || void 0 === Ze || Ze.call(fe, oM.handle(Me, Pe), oM.volume(Me, Pe), oM.rate(Me, Pe), oM.refDist(Me, Pe)), !0);
        case 43:
          return 12 === Be && (null === (Se = fe.soundFade) || void 0 === Se || Se.call(fe, wM.handle(Me, Pe), wM.to(Me, Pe), wM.ms(Me, Pe), wM.flags(Me, Pe)), !0);
        case 44:
          return 4 === Be && (null === (re = fe.soundStop) || void 0 === re || re.call(fe, JM.handle(Me, Pe)), !0);
        case 45:
          return 0 === Be && (null === (Ie = fe.soundReset) || void 0 === Ie || Ie.call(fe), !0);
        case 56:
          return 8 === Be && (null === (De = fe.replayFailed) || void 0 === De || De.call(fe, XM.reason(Me, Pe), XM.code(Me, Pe), XM.version(Me, Pe)), !0);
        case 57:
          return !(Be < 4) && (null === (be = fe.replayOption) || void 0 === be || be.call(fe, lM.key(Me, Pe), lM.tag(Me, Pe), Pe + 4, Be - 4), !0);
        case 58:
          return 16 === Be && (null === (ve = fe.replayFilePart) || void 0 === ve || ve.call(fe, GM.save(Me, Pe), GM.index(Me, Pe), GM.ptr(Me, Pe), GM.len(Me, Pe)), !0);
        case 59:
          return 16 === Be && (null === (ne = fe.replayFileReady) || void 0 === ne || ne.call(fe, VM.save(Me, Pe), VM.kind(Me, Pe), VM.parts(Me, Pe), VM.bytes(Me, Pe)), !0);
        case 60:
          return !(Be < 4) && (null === (Ae = fe.replayOpened) || void 0 === Ae || Ae.call(fe, yM.totalTicks(Me, Pe), Pe + 4, Be - 4), !0);
        case 61:
          return !(Be < 24) && (null === (ae = fe.replayUiEvent) || void 0 === ae || ae.call(fe, LM.what(Me, Pe), LM.int(Me, Pe), LM.x(Me, Pe), LM.y(Me, Pe), Pe + 24, Be - 24), !0);
        case 62:
          return 8 === Be && (null === (oe = fe.recorderEvent) || void 0 === oe || oe.call(fe, CM.what(Me, Pe), CM.kind(Me, Pe), CM.save(Me, Pe)), !0);
        default:
          return !1
      }
    }
    const gP = {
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
    let UP = new Uint8Array(0);

    function KP(ee) {
      return UP.buffer !== ee.buffer && (UP = new Uint8Array(ee.buffer)), UP
    }

    function kP(ee, Me, Pe) {
      const Be = ee.kK(66, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint8(Be + 0, Pe), !0
    }

    function iP(ee, Me, Pe) {
      const Be = ee.kK(67, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function dP(ee, Me, Pe) {
      const Be = ee.kK(68, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint8(Be + 0, Pe), !0
    }

    function mP(ee, Me, Pe, Be) {
      const fe = ee.kK(69, Me, 4 + Be.length);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setUint8(fe + 0, Pe), KP(Ee).set(Be, Ee.byteOffset + fe + 4), !0
    }

    function OP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(128, Me, 4 + fe.length);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setUint8(Ee + 0, Pe), Ne.setUint16(Ee + 2, Be, !0), KP(Ne).set(fe, Ne.byteOffset + Ee + 4), !0
    }

    function RP(ee, Me, Pe) {
      const Be = ee.kK(131, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setInt32(Be + 0, Pe, !0), !0
    }

    function uP(ee, Me, Pe) {
      const Be = ee.kK(132, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function ZP(ee, Me, Pe) {
      const Be = ee.kK(133, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function SP(ee, Me, Pe) {
      const Be = ee.kK(144, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint8(Be + 0, Pe), !0
    }

    function rP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(145, Me, 12);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setInt32(Ee + 0, Pe, !0), Ne.setInt32(Ee + 4, Be, !0), Ne.setInt32(Ee + 8, fe, !0), !0
    }

    function IP(ee, Me, Pe, Be) {
      const fe = ee.kK(256, Me, 4 + Be.length);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setUint16(fe + 0, Pe, !0), KP(Ee).set(Be, Ee.byteOffset + fe + 4), !0
    }

    function DP(ee, Me, Pe) {
      const Be = ee.kK(258, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint8(Be + 0, Pe), !0
    }

    function bP(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      const ge = ee.kK(320, Me, 48 + Fe.length);
      if (ge < 0) return !1;
      const Ue = ee.view;
      Ue.setUint32(ge + 0, Pe, !0), Ue.setUint16(ge + 4, Be, !0), Ue.setUint16(ge + 6, fe, !0), Ue.setUint32(ge + 8, Ee, !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat64(ge + 12 + 8 * Ke, Ne[Ke], !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat32(ge + 36 + 4 * Ke, Qe[Ke], !0);
      return KP(Ue).set(Fe, Ue.byteOffset + ge + 48), !0
    }

    function vP(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      const ge = ee.kK(321, Me, 48 + Fe.length);
      if (ge < 0) return !1;
      const Ue = ee.view;
      Ue.setUint32(ge + 0, Pe, !0), Ue.setInt32(ge + 4, Be, !0), Ue.setUint16(ge + 8, fe, !0), Ue.setUint16(ge + 10, Ee, !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat64(ge + 12 + 8 * Ke, Ne[Ke], !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat32(ge + 36 + 4 * Ke, Qe[Ke], !0);
      return KP(Ue).set(Fe, Ue.byteOffset + ge + 48), !0
    }

    function nP(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Qe = ee.kK(322, Me, 44 + Ne.length);
      if (Qe < 0) return !1;
      const Fe = ee.view;
      Fe.setUint32(Qe + 0, Pe, !0), Fe.setUint32(Qe + 4, Be, !0);
      for (let ge = 0; ge < 3; ge++) Fe.setFloat64(Qe + 8 + 8 * ge, fe[ge], !0);
      for (let ge = 0; ge < 3; ge++) Fe.setFloat32(Qe + 32 + 4 * ge, Ee[ge], !0);
      return KP(Fe).set(Ne, Fe.byteOffset + Qe + 44), !0
    }

    function AP(ee, Me, Pe) {
      const Be = ee.kK(323, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function aP(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(324, Me, 32 + Ee.length);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      Qe.setUint32(Ne + 0, Pe, !0), Qe.setUint32(Ne + 4, Be, !0);
      for (let Fe = 0; Fe < 3; Fe++) Qe.setFloat64(Ne + 8 + 8 * Fe, fe[Fe], !0);
      return KP(Qe).set(Ee, Qe.byteOffset + Ne + 32), !0
    }

    function oP(ee, Me) {
      return !(ee.kK(325, Me, 0) < 0)
    }

    function wP(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(384, Me, 16);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      return Qe.setUint32(Ne + 0, Pe, !0), Qe.setUint32(Ne + 4, Be, !0), Qe.setFloat32(Ne + 8, fe, !0), Qe.setFloat32(Ne + 12, Ee, !0), !0
    }

    function JP(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Qe = ee.kK(385, Me, 36 + Ne.length);
      if (Qe < 0) return !1;
      const Fe = ee.view;
      Fe.setUint32(Qe + 0, Pe, !0), Fe.setUint32(Qe + 4, Be, !0);
      for (let ge = 0; ge < 3; ge++) Fe.setFloat64(Qe + 8 + 8 * ge, fe[ge], !0);
      return Fe.setUint32(Qe + 32, Ee, !0), KP(Fe).set(Ne, Fe.byteOffset + Qe + 36), !0
    }

    function XP(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      const ge = ee.kK(386, Me, 56 + Fe.length);
      if (ge < 0) return !1;
      const Ue = ee.view;
      Ue.setUint32(ge + 0, Pe, !0), Ue.setUint8(ge + 4, Be);
      for (let Ke = 0; Ke < 4; Ke++) Ue.setFloat32(ge + 8 + 4 * Ke, fe[Ke], !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat64(ge + 24 + 8 * Ke, Ee[Ke], !0);
      return Ue.setUint32(ge + 48, Ne, !0), Ue.setUint32(ge + 52, Qe, !0), KP(Ue).set(Fe, Ue.byteOffset + ge + 56), !0
    }

    function lP(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
      const ge = ee.kK(387, Me, 56);
      if (ge < 0) return !1;
      const Ue = ee.view;
      Ue.setUint32(ge + 0, Pe, !0), Ue.setUint16(ge + 4, Be, !0), Ue.setUint8(ge + 6, fe);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat64(ge + 8 + 8 * Ke, Ee[Ke], !0);
      for (let Ke = 0; Ke < 2; Ke++) Ue.setFloat32(ge + 32 + 4 * Ke, Ne[Ke], !0);
      Ue.setFloat32(ge + 40, Qe, !0);
      for (let Ke = 0; Ke < 3; Ke++) Ue.setFloat32(ge + 44 + 4 * Ke, Fe[Ke], !0);
      return !0
    }

    function GP(ee, Me, Pe) {
      const Be = ee.kK(388, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function VP(ee, Me, Pe, Be) {
      const fe = ee.kK(389, Me, 8);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setInt32(fe + 0, Pe, !0), Ee.setFloat32(fe + 4, Be, !0), !0
    }

    function yP(ee, Me, Pe, Be) {
      const fe = ee.kK(390, Me, 8);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setInt32(fe + 0, Pe, !0), Ee.setFloat32(fe + 4, Be, !0), !0
    }

    function LP(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(391, Me, 12);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      return Qe.setFloat32(Ne + 0, Pe, !0), Qe.setFloat32(Ne + 4, Be, !0), Qe.setUint8(Ne + 8, fe), Qe.setUint8(Ne + 9, Ee), !0
    }

    function CP(ee, Me, Pe) {
      const Be = ee.kK(392, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function WP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(393, Me, 12);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setUint32(Ee + 0, Pe, !0), Ne.setUint16(Ee + 4, Be, !0), Ne.setFloat32(Ee + 8, fe, !0), !0
    }

    function YP(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke) {
      const ke = ee.kK(394, Me, 56 + Ke.length);
      if (ke < 0) return !1;
      const ie = ee.view;
      ie.setUint32(ke + 0, Pe, !0), ie.setUint16(ke + 4, Be, !0), ie.setUint8(ke + 6, fe), ie.setUint8(ke + 7, Ee);
      for (let de = 0; de < 3; de++) ie.setFloat64(ke + 8 + 8 * de, Ne[de], !0);
      ie.setFloat32(ke + 32, Qe, !0), ie.setInt32(ke + 36, Fe, !0);
      for (let de = 0; de < 3; de++) ie.setFloat32(ke + 40 + 4 * de, ge[de], !0);
      return ie.setFloat32(ke + 52, Ue, !0), KP(ie).set(Ke, ie.byteOffset + ke + 56), !0
    }

    function TP(ee, Me, Pe) {
      const Be = ee.kK(398, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setUint32(Be + 0, Pe, !0), !0
    }

    function xP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(399, Me, 12);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setUint32(Ee + 0, Pe, !0), Ne.setUint32(Ee + 4, Be, !0), Ne.setFloat32(Ee + 8, fe, !0), !0
    }

    function HP(ee, Me, Pe) {
      const Be = ee.kK(448, Me, 4);
      if (Be < 0) return !1;
      return ee.view.setFloat32(Be + 0, Pe, !0), !0
    }

    function qP(ee, Me, Pe, Be) {
      const fe = ee.kK(450, Me, 12);
      if (fe < 0) return !1;
      const Ee = ee.view;
      for (let Ne = 0; Ne < 2; Ne++) Ee.setFloat32(fe + 0 + 4 * Ne, Pe[Ne], !0);
      return Ee.setUint8(fe + 8, Be), !0
    }

    function zP(ee, Me, Pe, Be) {
      const fe = ee.kK(452, Me, 8);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setFloat32(fe + 0, Pe, !0), Ee.setUint8(fe + 4, Be), !0
    }

    function pP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(454, Me, 4);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setUint8(Ee + 0, Pe), Ne.setUint8(Ee + 1, Be), Ne.setUint8(Ee + 2, fe), !0
    }

    function cP(ee, Me, Pe, Be) {
      const fe = ee.kK(455, Me, 40);
      if (fe < 0) return !1;
      const Ee = ee.view;
      for (let Ne = 0; Ne < 9; Ne++) Ee.setInt32(fe + 0 + 4 * Ne, Pe[Ne], !0);
      return Ee.setUint32(fe + 36, Be, !0), !0
    }

    function jP(ee, Me, Pe, Be) {
      const fe = ee.kK(456, Me, 8);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setFloat32(fe + 0, Pe, !0), Ee.setUint8(fe + 4, Be), !0
    }

    function sP(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(457, Me, 16);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      for (let Qe = 0; Qe < 3; Qe++) Ne.setInt32(Ee + 0 + 4 * Qe, Pe[Qe], !0);
      for (let Qe = 0; Qe < 3; Qe++) Ne.setInt8(Ee + 12 + 1 * Qe, Be[Qe]);
      return Ne.setUint8(Ee + 15, fe), !0
    }

    function hP(ee, Me, Pe, Be) {
      const fe = ee.kK(458, Me, 16);
      if (fe < 0) return !1;
      const Ee = ee.view;
      for (let Ne = 0; Ne < 3; Ne++) Ee.setFloat32(fe + 0 + 4 * Ne, Pe[Ne], !0);
      return Ee.setFloat32(fe + 12, Be, !0), !0
    }

    function tP(ee, Me, Pe, Be) {
      const fe = ee.kK(530, Me, 4 + Be.length);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setUint8(fe + 0, Pe), KP(Ee).set(Be, Ee.byteOffset + fe + 4), !0
    }

    function eB(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(531, Me, 12 + Ee.length);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      return Qe.setFloat32(Ne + 0, Pe, !0), Qe.setFloat32(Ne + 4, Be, !0), Qe.setUint32(Ne + 8, fe, !0), KP(Qe).set(Ee, Qe.byteOffset + Ne + 12), !0
    }

    function MB(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(532, Me, 12 + Ee.length);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      return Qe.setInt32(Ne + 0, Pe, !0), Qe.setInt32(Ne + 4, Be, !0), Qe.setUint32(Ne + 8, fe, !0), KP(Qe).set(Ee, Qe.byteOffset + Ne + 12), !0
    }

    function PB(ee, Me, Pe, Be, fe) {
      const Ee = ee.kK(533, Me, 8 + fe.length);
      if (Ee < 0) return !1;
      const Ne = ee.view;
      return Ne.setInt32(Ee + 0, Pe, !0), Ne.setInt32(Ee + 4, Be, !0), KP(Ne).set(fe, Ne.byteOffset + Ee + 8), !0
    }

    function BB(ee, Me) {
      return !(ee.kK(576, Me, 0) < 0)
    }

    function fB(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.kK(577, Me, 36 + Ee.length);
      if (Ne < 0) return !1;
      const Qe = ee.view;
      Qe.setUint8(Ne + 0, Pe);
      for (let Fe = 0; Fe < 16; Fe++) Qe.setUint8(Ne + 4 + 1 * Fe, Be[Fe]);
      for (let Fe = 0; Fe < 16; Fe++) Qe.setUint8(Ne + 20 + 1 * Fe, fe[Fe]);
      return KP(Qe).set(Ee, Qe.byteOffset + Ne + 36), !0
    }

    function EB(ee, Me, Pe, Be) {
      const fe = ee.kK(578, Me, 4 + Be.length);
      if (fe < 0) return !1;
      const Ee = ee.view;
      return Ee.setUint8(fe + 0, Pe), KP(Ee).set(Be, Ee.byteOffset + fe + 4), !0
    }

    function NB(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      const Fe = ee.kK(579, Me, 36);
      if (Fe < 0) return !1;
      const ge = ee.view;
      return ge.setFloat64(Fe + 0, Pe, !0), ge.setFloat64(Fe + 8, Be, !0), ge.setFloat64(Fe + 16, fe, !0), ge.setFloat64(Fe + 24, Ee, !0), ge.setUint16(Fe + 32, Ne, !0), ge.setUint8(Fe + 34, Qe), !0
    }
    class QB {
      constructor(ee, Me) {
        this.core = ee, this.afterCall = Me
      }
      canModify(ee, Me, Pe) {
        const Be = this.core.eNe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      terrainBlocked(ee, Me, Pe, Be, fe) {
        const Ee = this.core.OQe(ee, Me, Pe, Be, fe);
        return this.afterCall(), Ee
      }
      HO(ee, Me, Pe, Be) {
        const fe = this.core.ui(ee, Me, Pe, Be);
        return this.afterCall(), fe
      }
      blockData(ee, Me, Pe) {
        const Be = this.core.sEe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      cameraSweep(ee, Me, Pe, Be, fe, Ee, Ne) {
        const Qe = this.core.tEe(ee, Me, Pe, Be, fe, Ee, Ne);
        return this.afterCall(), Qe
      }
      hasServerTarget(ee) {
        const Me = this.core.SNe(ee);
        return this.afterCall(), Me
      }
      entityInteractable(ee) {
        const Me = this.core.dNe(ee);
        return this.afterCall(), Me
      }
      entityCrouching(ee) {
        const Me = this.core.KNe(ee);
        return this.afterCall(), Me
      }
      entityDrawn(ee) {
        const Me = this.core.kNe(ee);
        return this.afterCall(), Me
      }
      predictServerPosition(ee, Me, Pe, Be) {
        const fe = this.core.yNe(ee, Me, Pe, Be);
        return this.afterCall(), fe
      }
      setOtherEntitySetting(ee, Me, Pe) {
        const Be = this.core.fQe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      entityInfoBatch(ee) {
        const Me = this.core.iNe(ee);
        return this.afterCall(), Me
      }
      entityName(ee) {
        const Me = this.core.mNe(ee);
        return this.afterCall(), Me
      }
      hasEffect(ee, Me) {
        const Pe = this.core.ZNe(ee, Me);
        return this.afterCall(), Pe
      }
      scratchPtr() {
        const ee = this.core.jNe();
        return this.afterCall(), ee
      }
      invSwap(ee, Me) {
        const Pe = this.core.nNe(ee, Me);
        return this.afterCall(), Pe
      }
      invMove(ee, Me, Pe) {
        const Be = this.core.DNe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      invQuickMove(ee, Me, Pe, Be) {
        const fe = this.core.bNe(ee, Me, Pe, Be);
        return this.afterCall(), fe
      }
      invRemove(ee, Me, Pe) {
        const Be = this.core.vNe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      invEnchant(ee, Me, Pe, Be, fe) {
        const Ee = this.core.INe(ee, Me, Pe, Be, fe);
        return this.afterCall(), Ee
      }
      craft(ee, Me, Pe) {
        const Be = this.core.craft(ee, Me, Pe);
        return this.afterCall(), Be
      }
      salvage(ee, Me, Pe) {
        const Be = this.core.salvage(ee, Me, Pe);
        return this.afterCall(), Be
      }
      selectSlot(ee) {
        const Me = this.core.sNe(ee);
        return this.afterCall(), Me
      }
      closeChest() {
        const ee = this.core.MNe();
        return this.afterCall(), ee
      }
      itemAttributesBatch(ee) {
        const Me = this.core.ANe(ee);
        return this.afterCall(), Me
      }
      itemNames() {
        const ee = this.core.vy();
        return this.afterCall(), ee
      }
      blockProps() {
        const ee = this.core.hEe();
        return this.afterCall(), ee
      }
      itemProps() {
        const ee = this.core.aNe();
        return this.afterCall(), ee
      }
      salvageRecipe(ee) {
        const Me = this.core.cNe(ee);
        return this.afterCall(), Me
      }
      craftingView(ee, Me, Pe) {
        const Be = this.core.ENe(ee, Me, Pe);
        return this.afterCall(), Be
      }
      directorView() {
        const ee = this.core.gNe();
        return this.afterCall(), ee
      }
      directorDefaultPose() {
        const ee = this.core.NNe();
        return this.afterCall(), ee
      }
      directorEntity(ee) {
        const Me = this.core.QNe(ee);
        return this.afterCall(), Me
      }
      directorPose(ee, Me, Pe, Be, fe, Ee) {
        const Ne = this.core.FNe(ee, Me, Pe, Be, fe, Ee);
        return this.afterCall(), Ne
      }
      passTimings(ee) {
        const Me = this.core.XNe(ee);
        return this.afterCall(), Me
      }
      drawCensus() {
        const ee = this.core.UNe();
        return this.afterCall(), ee
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);