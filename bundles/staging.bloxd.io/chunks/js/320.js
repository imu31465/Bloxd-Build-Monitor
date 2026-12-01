export const id = 320;
export const ids = [320];
export const modules = {
  43357: (rr, Lr, tr) => {
    tr.d(Lr, {
      $d: () => rL,
      $f: () => Vt,
      Ab: () => tt,
      Ac: () => Mr,
      Ad: () => nr,
      Bb: () => Lt,
      Bc: () => mL,
      Be: () => qt,
      Bf: () => Ht,
      Bg: () => Bt,
      C: () => hL,
      Cb: () => qL,
      D: () => yr,
      Dd: () => Jr,
      Eb: () => bL,
      Ee: () => Gt,
      Ef: () => Cp,
      Fc: () => pL,
      Fd: () => Tr,
      G: () => sL,
      Ge: () => ht,
      Hb: () => sr,
      Hd: () => BL,
      Hf: () => Lp,
      Ic: () => NL,
      Id: () => kr,
      Jb: () => Zr,
      K: () => Hr,
      Kd: () => Rr,
      Ke: () => Dt,
      Lc: () => ur,
      Lf: () => pp,
      M: () => Yr,
      Mb: () => vL,
      Md: () => eL,
      Ne: () => Jt,
      Nf: () => rp,
      O: () => Er,
      Oc: () => SL,
      P: () => dL,
      Pb: () => Qr,
      Pf: () => tp,
      Qd: () => ML,
      Qe: () => Tt,
      Rb: () => rt,
      Sb: () => Fr,
      Sc: () => kL,
      Sd: () => Or,
      Se: () => zt,
      T: () => qr,
      Td: () => yL,
      Tf: () => sp,
      Uc: () => tL,
      Wb: () => zr,
      We: () => nt,
      Wf: () => Qt,
      X: () => Ir,
      Xb: () => Vr,
      Xc: () => fr,
      Xd: () => GL,
      Y: () => kp,
      Z: () => UL,
      Zb: () => LL,
      Zd: () => OL,
      Zf: () => ct,
      _c: () => xr,
      _e: () => Ot,
      _f: () => Zt,
      ab: () => Gr,
      bc: () => aL,
      bd: () => pr,
      be: () => Ur,
      c: () => Kr,
      cd: () => lr,
      ce: () => dr,
      cf: () => it,
      cg: () => Pt,
      db: () => VL,
      dc: () => hr,
      dd: () => CL,
      dg: () => ot,
      ef: () => It,
      fb: () => zL,
      fe: () => jr,
      fg: () => xt,
      g: () => Cr,
      gf: () => dt,
      h: () => cr,
      hc: () => ir,
      hd: () => er,
      he: () => Nr,
      ib: () => mr,
      if: () => At,
      jf: () => bp,
      jg: () => et,
      k: () => Wr,
      kc: () => KL,
      kd: () => ar,
      ke: () => kt,
      lc: () => vr,
      le: () => Kp,
      lg: () => Wt,
      mb: () => QL,
      md: () => Br,
      me: () => Ut,
      n: () => St,
      nf: () => ft,
      ng: () => lt,
      o: () => bt,
      og: () => jt,
      pc: () => wr,
      pd: () => Kt,
      q: () => br,
      qb: () => Pr,
      qe: () => vt,
      qf: () => Yt,
      qg: () => mt,
      r: () => AL,
      rb: () => pt,
      sc: () => RL,
      tc: () => Sr,
      td: () => Ct,
      te: () => gt,
      tf: () => ut,
      tg: () => wt,
      u: () => IL,
      ub: () => st,
      vg: () => Mt,
      wc: () => XL,
      wf: () => Ft,
      xd: () => gr,
      xe: () => Xt,
      y: () => Xr,
      yb: () => or,
      yg: () => yt,
      zc: () => Ar,
      zd: () => Dr,
      zf: () => Et
    });
    const pr = -2147483648,
      sr = 12,
      Kr = 12,
      Cr = 4095,
      br = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      kr = {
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
      Sr = {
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
      Rr = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      Nr = {
        Alive: 16
      },
      yr = 32,
      qr = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      Br = {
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
      ar = 4294967295,
      er = 0,
      Zr = 4294967295,
      vr = 4,
      wr = 123,
      xr = -2147483648,
      jr = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      gr = 51,
      cr = 5,
      lr = 4294967295,
      fr = 4294967295,
      ur = 128,
      Hr = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      Er = 16,
      Yr = 255,
      Fr = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      ir = {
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
      nr = {
        Hotbar: 256,
        Drop: 257
      },
      Dr = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Tr = {
        Rate: 0,
        Gyro: 1
      },
      Jr = {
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
      Wr = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      Pr = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      or = {
        LookPointed: 1,
        Held: 2
      },
      Or = 3,
      Ar = {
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
      dr = {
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
      Ir = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Xr = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Mr = {
        Stackable: 1
      },
      hr = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      mr = {
        Detail: 1,
        RoomForOne: 2
      },
      Gr = {
        HaveIngredients: 1,
        Listed: 2
      },
      Qr = {
        HasOpts: 1
      },
      Vr = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      zr = {
        Up: 1,
        Down: 2
      },
      Ur = {
        TwoD: 1,
        Loop: 2
      },
      rL = {
        StopAfter: 1
      },
      LL = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      tL = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      pL = 255,
      sL = 65535,
      KL = 255,
      CL = 65535,
      bL = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      kL = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      SL = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      RL = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      NL = 4294967295,
      yL = 4294967295,
      qL = 255,
      BL = {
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
      aL = {
        critical: 123
      },
      eL = 4294967295,
      ZL = {
        BYTES: 4,
        ON: (rr, Lr) => rr.getUint32(Lr + 0, !0)
      },
      vL = {
        BYTES: 12,
        serverId: (rr, Lr) => rr.getInt32(Lr + 0, !0),
        index: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        kind: (rr, Lr) => rr.getUint16(Lr + 8, !0)
      },
      wL = {
        BYTES: 20,
        pos: (rr, Lr, tr) => rr.getInt32(Lr + 0 + 4 * tr, !0),
        actual: (rr, Lr) => rr.getUint32(Lr + 12, !0),
        dataLen: (rr, Lr) => rr.getUint32(Lr + 16, !0)
      },
      xL = {
        BYTES: 20,
        what: (rr, Lr) => rr.getUint8(Lr + 0),
        value: (rr, Lr) => rr.getInt16(Lr + 2, !0),
        pos: (rr, Lr, tr) => rr.getInt32(Lr + 4 + 4 * tr, !0),
        block: (rr, Lr) => rr.getUint32(Lr + 16, !0)
      },
      jL = {
        BYTES: 4,
        item: (rr, Lr) => rr.getUint16(Lr + 0, !0),
        slot: (rr, Lr) => rr.getUint8(Lr + 2)
      },
      gL = {
        BYTES: 16,
        target: (rr, Lr) => rr.getInt32(Lr + 0, !0),
        damage: (rr, Lr) => rr.getFloat32(Lr + 4, !0),
        distance: (rr, Lr) => rr.getFloat32(Lr + 8, !0),
        crit: (rr, Lr) => rr.getUint8(Lr + 12)
      },
      cL = {
        BYTES: 4,
        slot: (rr, Lr) => rr.getUint16(Lr + 0, !0)
      },
      lL = {
        BYTES: 20,
        what: (rr, Lr) => rr.getUint8(Lr + 0),
        value: (rr, Lr) => rr.getInt16(Lr + 2, !0),
        pos: (rr, Lr, tr) => rr.getInt32(Lr + 4 + 4 * tr, !0),
        block: (rr, Lr) => rr.getUint32(Lr + 16, !0)
      },
      fL = {
        BYTES: 12,
        serverId: (rr, Lr) => rr.getInt32(Lr + 0, !0),
        index: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        what: (rr, Lr) => rr.getUint16(Lr + 8, !0)
      },
      uL = {
        BYTES: 24,
        cx: (rr, Lr) => rr.getInt32(Lr + 0, !0),
        cy: (rr, Lr) => rr.getInt32(Lr + 4, !0),
        cz: (rr, Lr) => rr.getInt32(Lr + 8, !0),
        slot: (rr, Lr) => rr.getUint32(Lr + 12, !0),
        generation: (rr, Lr) => rr.getUint32(Lr + 16, !0),
        flags: (rr, Lr) => rr.getUint32(Lr + 20, !0)
      },
      HL = {
        BYTES: 44,
        pos: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        sound: (rr, Lr) => rr.getUint16(Lr + 24, !0),
        flags: (rr, Lr) => rr.getUint16(Lr + 26, !0),
        handle: (rr, Lr) => rr.getUint32(Lr + 28, !0),
        volume: (rr, Lr) => rr.getFloat32(Lr + 32, !0),
        rate: (rr, Lr) => rr.getFloat32(Lr + 36, !0),
        refDist: (rr, Lr) => rr.getFloat32(Lr + 40, !0)
      },
      EL = {
        BYTES: 28,
        pos: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        handle: (rr, Lr) => rr.getUint32(Lr + 24, !0)
      },
      YL = {
        BYTES: 16,
        handle: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        volume: (rr, Lr) => rr.getFloat32(Lr + 4, !0),
        rate: (rr, Lr) => rr.getFloat32(Lr + 8, !0),
        refDist: (rr, Lr) => rr.getFloat32(Lr + 12, !0)
      },
      FL = {
        BYTES: 12,
        handle: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        to: (rr, Lr) => rr.getFloat32(Lr + 4, !0),
        ms: (rr, Lr) => rr.getUint16(Lr + 8, !0),
        flags: (rr, Lr) => rr.getUint16(Lr + 10, !0)
      },
      iL = {
        BYTES: 4,
        handle: (rr, Lr) => rr.getUint32(Lr + 0, !0)
      },
      nL = {
        BYTES: 8,
        reason: (rr, Lr) => rr.getUint8(Lr + 0),
        code: (rr, Lr) => rr.getUint8(Lr + 1),
        version: (rr, Lr) => rr.getUint32(Lr + 4, !0)
      },
      DL = {
        BYTES: 4,
        key: (rr, Lr) => rr.getUint8(Lr + 0),
        tag: (rr, Lr) => rr.getUint8(Lr + 1)
      },
      TL = {
        BYTES: 16,
        save: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        index: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        ptr: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        len: (rr, Lr) => rr.getUint32(Lr + 12, !0)
      },
      JL = {
        BYTES: 16,
        save: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        kind: (rr, Lr) => rr.getUint8(Lr + 4),
        parts: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        bytes: (rr, Lr) => rr.getUint32(Lr + 12, !0)
      },
      WL = {
        BYTES: 4,
        totalTicks: (rr, Lr) => rr.getUint32(Lr + 0, !0)
      },
      PL = {
        BYTES: 24,
        what: (rr, Lr) => rr.getUint8(Lr + 0),
        int: (rr, Lr) => rr.getInt32(Lr + 4, !0),
        x: (rr, Lr) => rr.getFloat64(Lr + 8, !0),
        y: (rr, Lr) => rr.getFloat64(Lr + 16, !0)
      },
      oL = {
        BYTES: 8,
        what: (rr, Lr) => rr.getUint8(Lr + 0),
        kind: (rr, Lr) => rr.getUint8(Lr + 1),
        save: (rr, Lr) => rr.getUint32(Lr + 4, !0)
      },
      OL = {
        BYTES: 4,
        XC: (rr, Lr) => rr.getUint16(Lr + 0, !0)
      },
      AL = {
        BYTES: 360,
        eye: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        localPos: (rr, Lr, tr) => rr.getFloat64(Lr + 24 + 8 * tr, !0),
        epr: (rr, Lr, tr) => rr.getFloat64(Lr + 48 + 8 * tr, !0),
        viewProj: (rr, Lr, tr) => rr.getFloat32(Lr + 72 + 4 * tr, !0),
        origin: (rr, Lr, tr) => rr.getInt32(Lr + 136 + 4 * tr, !0),
        heading: (rr, Lr) => rr.getFloat32(Lr + 148, !0),
        pitch: (rr, Lr) => rr.getFloat32(Lr + 152, !0),
        tanHalfFovX: (rr, Lr) => rr.getFloat32(Lr + 156, !0),
        tanHalfFovY: (rr, Lr) => rr.getFloat32(Lr + 160, !0),
        viewportCss: (rr, Lr, tr) => rr.getFloat32(Lr + 164 + 4 * tr, !0),
        localVel: (rr, Lr, tr) => rr.getFloat32(Lr + 172 + 4 * tr, !0),
        actionDir: (rr, Lr, tr) => rr.getFloat32(Lr + 184 + 4 * tr, !0),
        localId: (rr, Lr) => rr.getInt32(Lr + 196, !0),
        playerFlags: (rr, Lr) => rr.getUint32(Lr + 200, !0),
        targetBlock: (rr, Lr, tr) => rr.getInt32(Lr + 204 + 4 * tr, !0),
        targetAdjacent: (rr, Lr, tr) => rr.getInt32(Lr + 216 + 4 * tr, !0),
        targetBlockId: (rr, Lr) => rr.getUint32(Lr + 228, !0),
        targetNormal: (rr, Lr, tr) => rr.getInt8(Lr + 232 + 1 * tr),
        targetFlags: (rr, Lr) => rr.getUint8(Lr + 235),
        pickedEntity: (rr, Lr) => rr.getInt32(Lr + 236, !0),
        breakingPos: (rr, Lr, tr) => rr.getInt32(Lr + 240 + 4 * tr, !0),
        breakingProgress: (rr, Lr) => rr.getFloat32(Lr + 252, !0),
        kY: (rr, Lr) => rr.getUint16(Lr + 256, !0),
        selectedSlot: (rr, Lr) => rr.getUint8(Lr + 258),
        heldFlags: (rr, Lr) => rr.getUint8(Lr + 259),
        heldAttrVersion: (rr, Lr) => rr.getUint32(Lr + 260, !0),
        inventoryVersion: (rr, Lr) => rr.getUint32(Lr + 264, !0),
        effectsVersion: (rr, Lr) => rr.getUint32(Lr + 268, !0),
        entitiesVersion: (rr, Lr) => rr.getUint32(Lr + 272, !0),
        entRenderPtr: (rr, Lr) => rr.getUint32(Lr + 276, !0),
        entCapacity: (rr, Lr) => rr.getUint32(Lr + 280, !0),
        frameMs: (rr, Lr) => rr.getFloat32(Lr + 284, !0),
        fps: (rr, Lr) => rr.getFloat32(Lr + 288, !0),
        entVisPtr: (rr, Lr) => rr.getUint32(Lr + 292, !0),
        momentumFrac: (rr, Lr) => rr.getFloat32(Lr + 296, !0),
        chunkSlotsPtr: (rr, Lr) => rr.getUint32(Lr + 300, !0),
        chunkSlotsLen: (rr, Lr) => rr.getUint32(Lr + 304, !0),
        walkThroughPtr: (rr, Lr) => rr.getUint32(Lr + 308, !0),
        walkThroughLen: (rr, Lr) => rr.getUint32(Lr + 312, !0),
        audioViewPtr: (rr, Lr) => rr.getUint32(Lr + 316, !0),
        inventoryViewPtr: (rr, Lr) => rr.getUint32(Lr + 320, !0),
        eventOverflowGen: (rr, Lr) => rr.getUint32(Lr + 324, !0),
        eventOverflowMask: (rr, Lr) => rr.getUint32(Lr + 328, !0),
        promptEntity: (rr, Lr) => rr.getInt32(Lr + 332, !0),
        replayViewPtr: (rr, Lr) => rr.getUint32(Lr + 336, !0),
        slotIcon: (rr, Lr) => rr.getUint32(Lr + 340, !0),
        localDeaths: (rr, Lr) => rr.getUint32(Lr + 344, !0),
        cameraFar: (rr, Lr) => rr.getFloat32(Lr + 348, !0),
        gliderBoostFuel: (rr, Lr) => rr.getUint32(Lr + 352, !0),
        interactLabel: (rr, Lr) => rr.getUint16(Lr + 356, !0),
        interactIcon: (rr, Lr) => rr.getUint16(Lr + 358, !0)
      },
      dL = {
        BYTES: 16,
        voxelsPtr: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        version: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        generation: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        QS: (rr, Lr) => rr.getUint32(Lr + 12, !0)
      },
      IL = {
        BYTES: 64,
        listener: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        forward: (rr, Lr, tr) => rr.getFloat32(Lr + 24 + 4 * tr, !0),
        up: (rr, Lr, tr) => rr.getFloat32(Lr + 36 + 4 * tr, !0),
        dropped: (rr, Lr) => rr.getUint32(Lr + 48, !0),
        unfollowed: (rr, Lr) => rr.getUint32(Lr + 52, !0),
        underwater: (rr, Lr) => rr.getUint32(Lr + 56, !0),
        waterNear: (rr, Lr) => rr.getUint32(Lr + 60, !0)
      },
      XL = {
        BYTES: 8,
        item: (rr, Lr) => rr.getUint16(Lr + 0, !0),
        amount: (rr, Lr) => rr.getUint16(Lr + 2, !0),
        attrVersion: (rr, Lr) => rr.getUint32(Lr + 4, !0)
      },
      ML = {
        BYTES: 76,
        version: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        state: (rr, Lr) => rr.getUint8(Lr + 4),
        cameraMode: (rr, Lr) => rr.getUint8(Lr + 5),
        ON: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        totalTicks: (rr, Lr) => rr.getUint32(Lr + 12, !0),
        speed: (rr, Lr) => rr.getFloat32(Lr + 16, !0),
        markIn: (rr, Lr) => rr.getUint32(Lr + 20, !0),
        markOut: (rr, Lr) => rr.getUint32(Lr + 24, !0),
        editVersion: (rr, Lr) => rr.getUint32(Lr + 28, !0),
        drops: (rr, Lr, tr) => rr.getUint32(Lr + 32 + 4 * tr, !0)
      },
      hL = {
        BYTES: 6,
        flags: (rr, Lr) => rr.getUint8(Lr + 0),
        harvestType: (rr, Lr) => rr.getUint8(Lr + 1),
        harvestLevel: (rr, Lr) => rr.getUint8(Lr + 2),
        attachedTop: (rr, Lr) => rr.getUint16(Lr + 4, !0)
      },
      mL = {
        BYTES: 3,
        flags: (rr, Lr) => rr.getUint8(Lr + 0),
        harvests: (rr, Lr) => rr.getUint8(Lr + 1),
        level: (rr, Lr) => rr.getUint8(Lr + 2)
      },
      GL = {
        BYTES: 12,
        item: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        amount: (rr, Lr) => rr.getFloat64(Lr + 4, !0)
      },
      QL = {
        BYTES: 16,
        recipes: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        ingredients: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        craftAllTimes: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        flags: (rr, Lr) => rr.getUint32(Lr + 12, !0)
      },
      VL = {
        BYTES: 10,
        item: (rr, Lr) => rr.getUint16(Lr + 0, !0),
        recipe: (rr, Lr) => rr.getUint16(Lr + 2, !0),
        produces: (rr, Lr) => rr.getUint16(Lr + 4, !0),
        requires: (rr, Lr) => rr.getUint16(Lr + 6, !0),
        flags: (rr, Lr) => rr.getUint8(Lr + 8)
      },
      zL = {
        BYTES: 4,
        amount: (rr, Lr) => rr.getUint16(Lr + 0, !0),
        items: (rr, Lr) => rr.getUint16(Lr + 2, !0)
      },
      UL = {
        BYTES: 8,
        amount: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        item: (rr, Lr) => rr.getUint16(Lr + 4, !0),
        from: (rr, Lr) => rr.getUint16(Lr + 6, !0)
      },
      rt = {
        BYTES: 16,
        serverId: (rr, Lr) => rr.getInt32(Lr + 0, !0),
        len: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        kind: (rr, Lr) => rr.getUint16(Lr + 8, !0),
        variation: (rr, Lr) => rr.getUint16(Lr + 10, !0),
        pose: (rr, Lr) => rr.getUint8(Lr + 12),
        meta: (rr, Lr) => rr.getUint8(Lr + 13),
        mesh: (rr, Lr) => rr.getUint8(Lr + 14),
        flags: (rr, Lr) => rr.getUint8(Lr + 15)
      },
      Lt = {
        BYTES: 104,
        terrainOpaque: (rr, Lr) => rr.getUint32(Lr + 0, !0),
        terrainTransparent: (rr, Lr) => rr.getUint32(Lr + 4, !0),
        terrainPack: (rr, Lr) => rr.getUint32(Lr + 8, !0),
        earthSky: (rr, Lr) => rr.getUint32(Lr + 12, !0),
        skyMeshes: (rr, Lr) => rr.getUint32(Lr + 16, !0),
        regular: (rr, Lr) => rr.getUint32(Lr + 20, !0),
        thin: (rr, Lr) => rr.getUint32(Lr + 24, !0),
        line: (rr, Lr) => rr.getUint32(Lr + 28, !0),
        text: (rr, Lr) => rr.getUint32(Lr + 32, !0),
        particles: (rr, Lr) => rr.getUint32(Lr + 36, !0),
        terrainParts: (rr, Lr) => rr.getUint32(Lr + 40, !0),
        terrainCompiling: (rr, Lr) => rr.getUint32(Lr + 44, !0),
        ringCopiesMax: (rr, Lr) => rr.getUint32(Lr + 48, !0),
        ringBusyWrites: (rr, Lr) => rr.getUint32(Lr + 52, !0),
        glCalls: (rr, Lr) => rr.getUint32(Lr + 56, !0),
        glDraws: (rr, Lr) => rr.getUint32(Lr + 60, !0),
        glBufferBinds: (rr, Lr) => rr.getUint32(Lr + 64, !0),
        glRangeBinds: (rr, Lr) => rr.getUint32(Lr + 68, !0),
        glAttributes: (rr, Lr) => rr.getUint32(Lr + 72, !0),
        glUniforms: (rr, Lr) => rr.getUint32(Lr + 76, !0),
        glBufferWrites: (rr, Lr) => rr.getUint32(Lr + 80, !0),
        glBufferBytes: (rr, Lr) => rr.getUint32(Lr + 84, !0),
        glTextureUploads: (rr, Lr) => rr.getUint32(Lr + 88, !0),
        glTextureBytes: (rr, Lr) => rr.getUint32(Lr + 92, !0),
        glPrograms: (rr, Lr) => rr.getUint32(Lr + 96, !0),
        glTextureBinds: (rr, Lr) => rr.getUint32(Lr + 100, !0)
      },
      tt = {
        BYTES: 16,
        fov: (rr, Lr) => rr.getFloat32(Lr + 0, !0),
        baseFov: (rr, Lr) => rr.getFloat32(Lr + 4, !0),
        aspect: (rr, Lr) => rr.getFloat32(Lr + 8, !0),
        bodyHeading: (rr, Lr) => rr.getFloat32(Lr + 12, !0)
      },
      pt = {
        BYTES: 32,
        eye: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        heading: (rr, Lr) => rr.getFloat32(Lr + 24, !0),
        pitch: (rr, Lr) => rr.getFloat32(Lr + 28, !0)
      },
      st = {
        BYTES: 48,
        feet: (rr, Lr, tr) => rr.getFloat64(Lr + 0 + 8 * tr, !0),
        eyeHeight: (rr, Lr) => rr.getFloat32(Lr + 24, !0),
        heading: (rr, Lr) => rr.getFloat32(Lr + 28, !0),
        headingIsDrawn: (rr, Lr) => rr.getUint32(Lr + 32, !0),
        pitch: (rr, Lr) => rr.getFloat32(Lr + 36, !0),
        lookHeading: (rr, Lr) => rr.getFloat32(Lr + 40, !0),
        armourWorn: (rr, Lr) => rr.getUint32(Lr + 44, !0)
      },
      Kt = 32,
      Ct = 63,
      bt = {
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

    function kt(rr, Lr, tr, pr, sr) {
      var Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr;
      switch (rr) {
        case 32:
          return 4 === pr && (null === (Kr = sr.tickEnd) || void 0 === Kr || Kr.call(sr, ZL.ON(Lr, tr)), !0);
        case 33:
          return 12 === pr && (null === (Cr = sr.entitySpawned) || void 0 === Cr || Cr.call(sr, vL.serverId(Lr, tr), vL.index(Lr, tr), vL.kind(Lr, tr)), !0);
        case 34:
          return 12 === pr && (null === (br = sr.entityDespawned) || void 0 === br || br.call(sr, vL.serverId(Lr, tr), vL.index(Lr, tr), vL.kind(Lr, tr)), !0);
        case 39:
          return !(pr < 20) && (null === (kr = sr.changeBlockFail) || void 0 === kr || kr.call(sr, wL.pos(Lr, tr, 0), wL.pos(Lr, tr, 1), wL.pos(Lr, tr, 2), wL.actual(Lr, tr), wL.dataLen(Lr, tr), tr + 20, pr - 20), !0);
        case 46:
          return 0 === pr && (null === (Sr = sr.changeBlockFailEnd) || void 0 === Sr || Sr.call(sr), !0);
        case 48:
          return 20 === pr && (null === (Rr = sr.inventoryEvent) || void 0 === Rr || Rr.call(sr, xL.what(Lr, tr), xL.value(Lr, tr), xL.pos(Lr, tr, 0), xL.pos(Lr, tr, 1), xL.pos(Lr, tr, 2), xL.block(Lr, tr)), !0);
        case 49:
          return 4 === pr && (null === (Nr = sr.heldItemChanged) || void 0 === Nr || Nr.call(sr, jL.item(Lr, tr), jL.slot(Lr, tr)), !0);
        case 50:
          return 16 === pr && (null === (yr = sr.shotDamage) || void 0 === yr || yr.call(sr, gL.target(Lr, tr), gL.damage(Lr, tr), gL.distance(Lr, tr), gL.crit(Lr, tr)), !0);
        case 51:
          return !(pr < 4) && (null === (qr = sr.enchantOffer) || void 0 === qr || qr.call(sr, cL.slot(Lr, tr), tr + 4, pr - 4), !0);
        case 52:
          return !(pr < 20) && (null === (Br = sr.uiEvent) || void 0 === Br || Br.call(sr, lL.what(Lr, tr), lL.value(Lr, tr), lL.pos(Lr, tr, 0), lL.pos(Lr, tr, 1), lL.pos(Lr, tr, 2), lL.block(Lr, tr), tr + 20, pr - 20), !0);
        case 53:
          return 12 === pr && (null === (ar = sr.entityInfoChanged) || void 0 === ar || ar.call(sr, fL.serverId(Lr, tr), fL.index(Lr, tr), fL.what(Lr, tr)), !0);
        case 55:
          return 24 === pr && (null === (er = sr.chunkSlot) || void 0 === er || er.call(sr, uL.cx(Lr, tr), uL.cy(Lr, tr), uL.cz(Lr, tr), uL.slot(Lr, tr), uL.generation(Lr, tr), uL.flags(Lr, tr)), !0);
        case 40:
          return 44 === pr && (null === (Zr = sr.playSound) || void 0 === Zr || Zr.call(sr, HL.pos(Lr, tr, 0), HL.pos(Lr, tr, 1), HL.pos(Lr, tr, 2), HL.sound(Lr, tr), HL.flags(Lr, tr), HL.handle(Lr, tr), HL.volume(Lr, tr), HL.rate(Lr, tr), HL.refDist(Lr, tr)), !0);
        case 41:
          return 28 === pr && (null === (vr = sr.soundPos) || void 0 === vr || vr.call(sr, EL.pos(Lr, tr, 0), EL.pos(Lr, tr, 1), EL.pos(Lr, tr, 2), EL.handle(Lr, tr)), !0);
        case 42:
          return 16 === pr && (null === (wr = sr.soundSet) || void 0 === wr || wr.call(sr, YL.handle(Lr, tr), YL.volume(Lr, tr), YL.rate(Lr, tr), YL.refDist(Lr, tr)), !0);
        case 43:
          return 12 === pr && (null === (xr = sr.soundFade) || void 0 === xr || xr.call(sr, FL.handle(Lr, tr), FL.to(Lr, tr), FL.ms(Lr, tr), FL.flags(Lr, tr)), !0);
        case 44:
          return 4 === pr && (null === (jr = sr.soundStop) || void 0 === jr || jr.call(sr, iL.handle(Lr, tr)), !0);
        case 45:
          return 0 === pr && (null === (gr = sr.soundReset) || void 0 === gr || gr.call(sr), !0);
        case 56:
          return 8 === pr && (null === (cr = sr.replayFailed) || void 0 === cr || cr.call(sr, nL.reason(Lr, tr), nL.code(Lr, tr), nL.version(Lr, tr)), !0);
        case 57:
          return !(pr < 4) && (null === (lr = sr.replayOption) || void 0 === lr || lr.call(sr, DL.key(Lr, tr), DL.tag(Lr, tr), tr + 4, pr - 4), !0);
        case 58:
          return 16 === pr && (null === (fr = sr.replayFilePart) || void 0 === fr || fr.call(sr, TL.save(Lr, tr), TL.index(Lr, tr), TL.ptr(Lr, tr), TL.len(Lr, tr)), !0);
        case 59:
          return 16 === pr && (null === (ur = sr.replayFileReady) || void 0 === ur || ur.call(sr, JL.save(Lr, tr), JL.kind(Lr, tr), JL.parts(Lr, tr), JL.bytes(Lr, tr)), !0);
        case 60:
          return !(pr < 4) && (null === (Hr = sr.replayOpened) || void 0 === Hr || Hr.call(sr, WL.totalTicks(Lr, tr), tr + 4, pr - 4), !0);
        case 61:
          return !(pr < 24) && (null === (Er = sr.replayUiEvent) || void 0 === Er || Er.call(sr, PL.what(Lr, tr), PL.int(Lr, tr), PL.x(Lr, tr), PL.y(Lr, tr), tr + 24, pr - 24), !0);
        case 62:
          return 8 === pr && (null === (Yr = sr.recorderEvent) || void 0 === Yr || Yr.call(sr, oL.what(Lr, tr), oL.kind(Lr, tr), oL.save(Lr, tr)), !0);
        default:
          return !1
      }
    }
    const St = {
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
    let Rt = new Uint8Array(0);

    function Nt(rr) {
      return Rt.buffer !== rr.buffer && (Rt = new Uint8Array(rr.buffer)), Rt
    }

    function yt(rr, Lr, tr) {
      const pr = rr.FN(66, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint8(pr + 0, tr), !0
    }

    function qt(rr, Lr, tr) {
      const pr = rr.FN(67, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function Bt(rr, Lr, tr) {
      const pr = rr.FN(68, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint8(pr + 0, tr), !0
    }

    function et(rr, Lr, tr, pr) {
      const sr = rr.FN(69, Lr, 4 + pr.length);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setUint8(sr + 0, tr), Nt(Kr).set(pr, Kr.byteOffset + sr + 4), !0
    }

    function Zt(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(128, Lr, 4 + sr.length);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setUint8(Kr + 0, tr), Cr.setUint16(Kr + 2, pr, !0), Nt(Cr).set(sr, Cr.byteOffset + Kr + 4), !0
    }

    function vt(rr, Lr, tr) {
      const pr = rr.FN(131, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setInt32(pr + 0, tr, !0), !0
    }

    function wt(rr, Lr, tr) {
      const pr = rr.FN(132, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function xt(rr, Lr, tr) {
      const pr = rr.FN(133, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function jt(rr, Lr, tr) {
      const pr = rr.FN(144, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint8(pr + 0, tr), !0
    }

    function gt(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(145, Lr, 12);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setInt32(Kr + 0, tr, !0), Cr.setInt32(Kr + 4, pr, !0), Cr.setInt32(Kr + 8, sr, !0), !0
    }

    function ct(rr, Lr, tr, pr) {
      const sr = rr.FN(256, Lr, 4 + pr.length);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setUint16(sr + 0, tr, !0), Nt(Kr).set(pr, Kr.byteOffset + sr + 4), !0
    }

    function lt(rr, Lr, tr) {
      const pr = rr.FN(258, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint8(pr + 0, tr), !0
    }

    function ft(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      const Sr = rr.FN(320, Lr, 48 + kr.length);
      if (Sr < 0) return !1;
      const Rr = rr.view;
      Rr.setUint32(Sr + 0, tr, !0), Rr.setUint16(Sr + 4, pr, !0), Rr.setUint16(Sr + 6, sr, !0), Rr.setUint32(Sr + 8, Kr, !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat64(Sr + 12 + 8 * Nr, Cr[Nr], !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat32(Sr + 36 + 4 * Nr, br[Nr], !0);
      return Nt(Rr).set(kr, Rr.byteOffset + Sr + 48), !0
    }

    function ut(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      const Sr = rr.FN(321, Lr, 48 + kr.length);
      if (Sr < 0) return !1;
      const Rr = rr.view;
      Rr.setUint32(Sr + 0, tr, !0), Rr.setInt32(Sr + 4, pr, !0), Rr.setUint16(Sr + 8, sr, !0), Rr.setUint16(Sr + 10, Kr, !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat64(Sr + 12 + 8 * Nr, Cr[Nr], !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat32(Sr + 36 + 4 * Nr, br[Nr], !0);
      return Nt(Rr).set(kr, Rr.byteOffset + Sr + 48), !0
    }

    function Ht(rr, Lr, tr, pr, sr, Kr, Cr) {
      const br = rr.FN(322, Lr, 44 + Cr.length);
      if (br < 0) return !1;
      const kr = rr.view;
      kr.setUint32(br + 0, tr, !0), kr.setUint32(br + 4, pr, !0);
      for (let Sr = 0; Sr < 3; Sr++) kr.setFloat64(br + 8 + 8 * Sr, sr[Sr], !0);
      for (let Sr = 0; Sr < 3; Sr++) kr.setFloat32(br + 32 + 4 * Sr, Kr[Sr], !0);
      return Nt(kr).set(Cr, kr.byteOffset + br + 44), !0
    }

    function Et(rr, Lr, tr) {
      const pr = rr.FN(323, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function Yt(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(324, Lr, 32 + Kr.length);
      if (Cr < 0) return !1;
      const br = rr.view;
      br.setUint32(Cr + 0, tr, !0), br.setUint32(Cr + 4, pr, !0);
      for (let kr = 0; kr < 3; kr++) br.setFloat64(Cr + 8 + 8 * kr, sr[kr], !0);
      return Nt(br).set(Kr, br.byteOffset + Cr + 32), !0
    }

    function Ft(rr, Lr) {
      return !(rr.FN(325, Lr, 0) < 0)
    }

    function it(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(384, Lr, 16);
      if (Cr < 0) return !1;
      const br = rr.view;
      return br.setUint32(Cr + 0, tr, !0), br.setUint32(Cr + 4, pr, !0), br.setFloat32(Cr + 8, sr, !0), br.setFloat32(Cr + 12, Kr, !0), !0
    }

    function nt(rr, Lr, tr, pr, sr, Kr, Cr) {
      const br = rr.FN(385, Lr, 36 + Cr.length);
      if (br < 0) return !1;
      const kr = rr.view;
      kr.setUint32(br + 0, tr, !0), kr.setUint32(br + 4, pr, !0);
      for (let Sr = 0; Sr < 3; Sr++) kr.setFloat64(br + 8 + 8 * Sr, sr[Sr], !0);
      return kr.setUint32(br + 32, Kr, !0), Nt(kr).set(Cr, kr.byteOffset + br + 36), !0
    }

    function Dt(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      const Sr = rr.FN(386, Lr, 56 + kr.length);
      if (Sr < 0) return !1;
      const Rr = rr.view;
      Rr.setUint32(Sr + 0, tr, !0), Rr.setUint8(Sr + 4, pr);
      for (let Nr = 0; Nr < 4; Nr++) Rr.setFloat32(Sr + 8 + 4 * Nr, sr[Nr], !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat64(Sr + 24 + 8 * Nr, Kr[Nr], !0);
      return Rr.setUint32(Sr + 48, Cr, !0), Rr.setUint32(Sr + 52, br, !0), Nt(Rr).set(kr, Rr.byteOffset + Sr + 56), !0
    }

    function Tt(rr, Lr, tr, pr, sr, Kr, Cr, br, kr) {
      const Sr = rr.FN(387, Lr, 56);
      if (Sr < 0) return !1;
      const Rr = rr.view;
      Rr.setUint32(Sr + 0, tr, !0), Rr.setUint16(Sr + 4, pr, !0), Rr.setUint8(Sr + 6, sr);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat64(Sr + 8 + 8 * Nr, Kr[Nr], !0);
      for (let Nr = 0; Nr < 2; Nr++) Rr.setFloat32(Sr + 32 + 4 * Nr, Cr[Nr], !0);
      Rr.setFloat32(Sr + 40, br, !0);
      for (let Nr = 0; Nr < 3; Nr++) Rr.setFloat32(Sr + 44 + 4 * Nr, kr[Nr], !0);
      return !0
    }

    function Jt(rr, Lr, tr) {
      const pr = rr.FN(388, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function Wt(rr, Lr, tr, pr) {
      const sr = rr.FN(389, Lr, 8);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setInt32(sr + 0, tr, !0), Kr.setFloat32(sr + 4, pr, !0), !0
    }

    function Pt(rr, Lr, tr, pr) {
      const sr = rr.FN(390, Lr, 8);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setInt32(sr + 0, tr, !0), Kr.setFloat32(sr + 4, pr, !0), !0
    }

    function ot(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(391, Lr, 12);
      if (Cr < 0) return !1;
      const br = rr.view;
      return br.setFloat32(Cr + 0, tr, !0), br.setFloat32(Cr + 4, pr, !0), br.setUint8(Cr + 8, sr), br.setUint8(Cr + 9, Kr), !0
    }

    function Ot(rr, Lr, tr) {
      const pr = rr.FN(392, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function At(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(393, Lr, 12);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setUint32(Kr + 0, tr, !0), Cr.setUint16(Kr + 4, pr, !0), Cr.setFloat32(Kr + 8, sr, !0), !0
    }

    function dt(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr) {
      const yr = rr.FN(394, Lr, 56 + Nr.length);
      if (yr < 0) return !1;
      const qr = rr.view;
      qr.setUint32(yr + 0, tr, !0), qr.setUint16(yr + 4, pr, !0), qr.setUint8(yr + 6, sr), qr.setUint8(yr + 7, Kr);
      for (let Br = 0; Br < 3; Br++) qr.setFloat64(yr + 8 + 8 * Br, Cr[Br], !0);
      qr.setFloat32(yr + 32, br, !0), qr.setInt32(yr + 36, kr, !0);
      for (let Br = 0; Br < 3; Br++) qr.setFloat32(yr + 40 + 4 * Br, Sr[Br], !0);
      return qr.setFloat32(yr + 52, Rr, !0), Nt(qr).set(Nr, qr.byteOffset + yr + 56), !0
    }

    function It(rr, Lr, tr) {
      const pr = rr.FN(398, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setUint32(pr + 0, tr, !0), !0
    }

    function Xt(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(399, Lr, 12);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setUint32(Kr + 0, tr, !0), Cr.setUint32(Kr + 4, pr, !0), Cr.setFloat32(Kr + 8, sr, !0), !0
    }

    function Mt(rr, Lr, tr) {
      const pr = rr.FN(448, Lr, 4);
      if (pr < 0) return !1;
      return rr.view.setFloat32(pr + 0, tr, !0), !0
    }

    function ht(rr, Lr, tr, pr) {
      const sr = rr.FN(450, Lr, 12);
      if (sr < 0) return !1;
      const Kr = rr.view;
      for (let Cr = 0; Cr < 2; Cr++) Kr.setFloat32(sr + 0 + 4 * Cr, tr[Cr], !0);
      return Kr.setUint8(sr + 8, pr), !0
    }

    function mt(rr, Lr, tr, pr) {
      const sr = rr.FN(452, Lr, 8);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setFloat32(sr + 0, tr, !0), Kr.setUint8(sr + 4, pr), !0
    }

    function Gt(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(454, Lr, 4);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setUint8(Kr + 0, tr), Cr.setUint8(Kr + 1, pr), Cr.setUint8(Kr + 2, sr), !0
    }

    function Qt(rr, Lr, tr, pr) {
      const sr = rr.FN(455, Lr, 40);
      if (sr < 0) return !1;
      const Kr = rr.view;
      for (let Cr = 0; Cr < 9; Cr++) Kr.setInt32(sr + 0 + 4 * Cr, tr[Cr], !0);
      return Kr.setUint32(sr + 36, pr, !0), !0
    }

    function Vt(rr, Lr, tr, pr) {
      const sr = rr.FN(456, Lr, 8);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setFloat32(sr + 0, tr, !0), Kr.setUint8(sr + 4, pr), !0
    }

    function zt(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(457, Lr, 16);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      for (let br = 0; br < 3; br++) Cr.setInt32(Kr + 0 + 4 * br, tr[br], !0);
      for (let br = 0; br < 3; br++) Cr.setInt8(Kr + 12 + 1 * br, pr[br]);
      return Cr.setUint8(Kr + 15, sr), !0
    }

    function Ut(rr, Lr, tr, pr) {
      const sr = rr.FN(458, Lr, 16);
      if (sr < 0) return !1;
      const Kr = rr.view;
      for (let Cr = 0; Cr < 3; Cr++) Kr.setFloat32(sr + 0 + 4 * Cr, tr[Cr], !0);
      return Kr.setFloat32(sr + 12, pr, !0), !0
    }

    function rp(rr, Lr, tr, pr) {
      const sr = rr.FN(530, Lr, 4 + pr.length);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setUint8(sr + 0, tr), Nt(Kr).set(pr, Kr.byteOffset + sr + 4), !0
    }

    function Lp(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(531, Lr, 12 + Kr.length);
      if (Cr < 0) return !1;
      const br = rr.view;
      return br.setFloat32(Cr + 0, tr, !0), br.setFloat32(Cr + 4, pr, !0), br.setUint32(Cr + 8, sr, !0), Nt(br).set(Kr, br.byteOffset + Cr + 12), !0
    }

    function tp(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(532, Lr, 12 + Kr.length);
      if (Cr < 0) return !1;
      const br = rr.view;
      return br.setInt32(Cr + 0, tr, !0), br.setInt32(Cr + 4, pr, !0), br.setUint32(Cr + 8, sr, !0), Nt(br).set(Kr, br.byteOffset + Cr + 12), !0
    }

    function pp(rr, Lr, tr, pr, sr) {
      const Kr = rr.FN(533, Lr, 8 + sr.length);
      if (Kr < 0) return !1;
      const Cr = rr.view;
      return Cr.setInt32(Kr + 0, tr, !0), Cr.setInt32(Kr + 4, pr, !0), Nt(Cr).set(sr, Cr.byteOffset + Kr + 8), !0
    }

    function sp(rr, Lr) {
      return !(rr.FN(576, Lr, 0) < 0)
    }

    function Kp(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.FN(577, Lr, 36 + Kr.length);
      if (Cr < 0) return !1;
      const br = rr.view;
      br.setUint8(Cr + 0, tr);
      for (let kr = 0; kr < 16; kr++) br.setUint8(Cr + 4 + 1 * kr, pr[kr]);
      for (let kr = 0; kr < 16; kr++) br.setUint8(Cr + 20 + 1 * kr, sr[kr]);
      return Nt(br).set(Kr, br.byteOffset + Cr + 36), !0
    }

    function Cp(rr, Lr, tr, pr) {
      const sr = rr.FN(578, Lr, 4 + pr.length);
      if (sr < 0) return !1;
      const Kr = rr.view;
      return Kr.setUint8(sr + 0, tr), Nt(Kr).set(pr, Kr.byteOffset + sr + 4), !0
    }

    function bp(rr, Lr, tr, pr, sr, Kr, Cr, br) {
      const kr = rr.FN(579, Lr, 36);
      if (kr < 0) return !1;
      const Sr = rr.view;
      return Sr.setFloat64(kr + 0, tr, !0), Sr.setFloat64(kr + 8, pr, !0), Sr.setFloat64(kr + 16, sr, !0), Sr.setFloat64(kr + 24, Kr, !0), Sr.setUint16(kr + 32, Cr, !0), Sr.setUint8(kr + 34, br), !0
    }
    class kp {
      constructor(rr, Lr) {
        this.core = rr, this.afterCall = Lr
      }
      canModify(rr, Lr, tr) {
        const pr = this.core.eCr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      terrainBlocked(rr, Lr, tr, pr, sr) {
        const Kr = this.core.Wbr(rr, Lr, tr, pr, sr);
        return this.afterCall(), Kr
      }
      rZ(rr, Lr, tr, pr) {
        const sr = this.core.Wq(rr, Lr, tr, pr);
        return this.afterCall(), sr
      }
      blockData(rr, Lr, tr) {
        const pr = this.core.qCr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      cameraSweep(rr, Lr, tr, pr, sr, Kr, Cr) {
        const br = this.core.aCr(rr, Lr, tr, pr, sr, Kr, Cr);
        return this.afterCall(), br
      }
      hasServerTarget(rr) {
        const Lr = this.core.WCr(rr);
        return this.afterCall(), Lr
      }
      entityInteractable(rr) {
        const Lr = this.core.FCr(rr);
        return this.afterCall(), Lr
      }
      entityCrouching(rr) {
        const Lr = this.core.HCr(rr);
        return this.afterCall(), Lr
      }
      entityDrawn(rr) {
        const Lr = this.core.ECr(rr);
        return this.afterCall(), Lr
      }
      predictServerPosition(rr, Lr, tr, pr) {
        const sr = this.core.Lbr(rr, Lr, tr, pr);
        return this.afterCall(), sr
      }
      setOtherEntitySetting(rr, Lr, tr) {
        const pr = this.core.lbr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      entityInfoBatch(rr) {
        const Lr = this.core.YCr(rr);
        return this.afterCall(), Lr
      }
      entityName(rr) {
        const Lr = this.core.iCr(rr);
        return this.afterCall(), Lr
      }
      hasEffect(rr, Lr) {
        const tr = this.core.JCr(rr, Lr);
        return this.afterCall(), tr
      }
      scratchPtr() {
        const rr = this.core.abr();
        return this.afterCall(), rr
      }
      invSwap(rr, Lr) {
        const tr = this.core.XCr(rr, Lr);
        return this.afterCall(), tr
      }
      invMove(rr, Lr, tr) {
        const pr = this.core.ACr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      invQuickMove(rr, Lr, tr, pr) {
        const sr = this.core.dCr(rr, Lr, tr, pr);
        return this.afterCall(), sr
      }
      invRemove(rr, Lr, tr) {
        const pr = this.core.ICr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      invEnchant(rr, Lr, tr, pr, sr) {
        const Kr = this.core.OCr(rr, Lr, tr, pr, sr);
        return this.afterCall(), Kr
      }
      craft(rr, Lr, tr) {
        const pr = this.core.craft(rr, Lr, tr);
        return this.afterCall(), pr
      }
      salvage(rr, Lr, tr) {
        const pr = this.core.salvage(rr, Lr, tr);
        return this.afterCall(), pr
      }
      selectSlot(rr) {
        const Lr = this.core.ebr(rr);
        return this.afterCall(), Lr
      }
      closeChest() {
        const rr = this.core.ZCr();
        return this.afterCall(), rr
      }
      itemAttributesBatch(rr) {
        const Lr = this.core.MCr(rr);
        return this.afterCall(), Lr
      }
      itemNames() {
        const rr = this.core.OJ();
        return this.afterCall(), rr
      }
      blockProps() {
        const rr = this.core.BCr();
        return this.afterCall(), rr
      }
      itemProps() {
        const rr = this.core.hCr();
        return this.afterCall(), rr
      }
      salvageRecipe(rr) {
        const Lr = this.core.Bbr(rr);
        return this.afterCall(), Lr
      }
      craftingView(rr, Lr, tr) {
        const pr = this.core.jCr(rr, Lr, tr);
        return this.afterCall(), pr
      }
      directorView() {
        const rr = this.core.fCr();
        return this.afterCall(), rr
      }
      directorDefaultPose() {
        const rr = this.core.gCr();
        return this.afterCall(), rr
      }
      directorEntity(rr) {
        const Lr = this.core.cCr(rr);
        return this.afterCall(), Lr
      }
      directorPose(rr, Lr, tr, pr, sr, Kr) {
        const Cr = this.core.lCr(rr, Lr, tr, pr, sr, Kr);
        return this.afterCall(), Cr
      }
      passTimings(rr) {
        const Lr = this.core.VCr(rr);
        return this.afterCall(), Lr
      }
      drawCensus() {
        const rr = this.core.uCr();
        return this.afterCall(), rr
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);