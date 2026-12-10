export const id = 308;
export const ids = [308];
export const modules = {
  41866: (ff, tf, If) => {
    If.d(tf, {
      $c: () => ut,
      $f: () => bb,
      A: () => Mt,
      Ab: () => hf,
      Ac: () => Et,
      Ae: () => tt,
      Af: () => ZI,
      Ag: () => HI,
      Bd: () => Cf,
      Bg: () => vI,
      C: () => Mf,
      Ce: () => Zf,
      Cg: () => NI,
      Dc: () => Uf,
      Df: () => db,
      Eb: () => nI,
      Ec: () => Jf,
      Ed: () => of,
      F: () => gt,
      Fg: () => TI,
      Ge: () => Tf,
      Hb: () => EI,
      Hc: () => zt,
      Hd: () => Xf,
      Hf: () => BI,
      I: () => zf,
      Ie: () => Df,
      Ig: () => wI,
      Jb: () => vf,
      Jd: () => aI,
      Jf: () => SI,
      Kc: () => df,
      Ke: () => sI,
      Lg: () => hI,
      M: () => nt,
      Mb: () => LI,
      Mc: () => Wt,
      Md: () => dI,
      Nf: () => QI,
      O: () => Qf,
      Ob: () => eI,
      Oe: () => Eb,
      Of: () => VI,
      Og: () => lI,
      Pb: () => ot,
      Pc: () => Gf,
      Pd: () => Of,
      R: () => Af,
      Rb: () => ct,
      Re: () => tb,
      Rf: () => AI,
      Rg: () => OI,
      Se: () => JI,
      T: () => Yf,
      Tc: () => Wf,
      Td: () => Rf,
      Ub: () => ef,
      V: () => it,
      Vf: () => YI,
      Vg: () => gI,
      Wc: () => pt,
      We: () => kI,
      Xd: () => jf,
      Xe: () => MI,
      Xg: () => rI,
      Yb: () => wf,
      Yd: () => yf,
      Yf: () => ab,
      Z: () => uf,
      Zg: () => WI,
      _: () => xf,
      _b: () => rt,
      _c: () => Lt,
      _e: () => oI,
      _g: () => XI,
      ae: () => Pf,
      af: () => pI,
      c: () => Lf,
      cb: () => cb,
      cc: () => Ff,
      ce: () => Ct,
      cf: () => qI,
      ch: () => CI,
      dd: () => Bf,
      df: () => PI,
      dg: () => Lb,
      ec: () => bI,
      ed: () => Dt,
      fc: () => Sf,
      fe: () => af,
      ff: () => mI,
      g: () => nf,
      gb: () => II,
      hd: () => st,
      hf: () => yI,
      hg: () => Ib,
      ie: () => sf,
      j: () => kf,
      jb: () => pf,
      jc: () => ft,
      jf: () => fb,
      kg: () => eb,
      ld: () => et,
      le: () => Ut,
      m: () => mf,
      mc: () => Hf,
      mg: () => nb,
      nb: () => fI,
      nf: () => RI,
      oc: () => bt,
      od: () => lf,
      pe: () => qt,
      q: () => DI,
      qg: () => FI,
      rb: () => tI,
      rc: () => wt,
      rd: () => rf,
      re: () => Nf,
      rf: () => GI,
      sd: () => bf,
      sf: () => jI,
      t: () => cI,
      tb: () => gf,
      ue: () => Xt,
      ug: () => KI,
      v: () => Ef,
      vc: () => qf,
      vd: () => Kf,
      ve: () => Ft,
      wb: () => Ht,
      wf: () => iI,
      xe: () => Zt,
      xg: () => UI,
      y: () => xt,
      yd: () => dt,
      ye: () => It,
      yf: () => xI,
      zc: () => Vf
    });
    const bf = -2147483648,
      ef = 12,
      Lf = 12,
      nf = 4095,
      Ef = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      af = {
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
      df = {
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
      sf = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      Df = {
        Alive: 16
      },
      zf = 32,
      uf = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      Xf = {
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
      of = 4294967295,
      Cf = 0,
      wf = 4294967295,
      Uf = 4,
      Jf = 123,
      rf = -2147483648,
      Tf = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      Of = 51,
      kf = 5,
      Kf = 4294967295,
      lf = 4294967295,
      Bf = 128,
      Qf = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      Yf = 16,
      Af = 255,
      Sf = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      Vf = {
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
      jf = {
        Hotbar: 256,
        Drop: 257
      },
      Rf = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Pf = {
        Rate: 0,
        Gyro: 1
      },
      yf = {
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
      mf = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      hf = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      vf = {
        LookPointed: 1,
        Held: 2
      },
      Nf = 3,
      Gf = {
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
      Zf = {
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
      xf = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Mf = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Wf = {
        Stackable: 1
      },
      qf = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      gf = {
        Detail: 1,
        RoomForOne: 2
      },
      pf = {
        HaveIngredients: 1,
        Listed: 2
      },
      Ff = {
        HasOpts: 1
      },
      Hf = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      ft = {
        Up: 1,
        Down: 2
      },
      tt = {
        TwoD: 1,
        Loop: 2
      },
      It = {
        StopAfter: 1
      },
      bt = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      et = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      Lt = 255,
      nt = 65535,
      Et = 255,
      dt = 65535,
      ct = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      st = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      Dt = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      zt = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      ut = 4294967295,
      Xt = 4294967295,
      ot = 255,
      Ct = {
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
      wt = {
        critical: 123
      },
      Ut = 4294967295,
      Jt = {
        BYTES: 4,
        tD: (ff, tf) => ff.getUint32(tf + 0, !0)
      },
      rt = {
        BYTES: 12,
        serverId: (ff, tf) => ff.getInt32(tf + 0, !0),
        index: (ff, tf) => ff.getUint32(tf + 4, !0),
        kind: (ff, tf) => ff.getUint16(tf + 8, !0)
      },
      Tt = {
        BYTES: 20,
        pos: (ff, tf, If) => ff.getInt32(tf + 0 + 4 * If, !0),
        actual: (ff, tf) => ff.getUint32(tf + 12, !0),
        dataLen: (ff, tf) => ff.getUint32(tf + 16, !0)
      },
      Ot = {
        BYTES: 20,
        what: (ff, tf) => ff.getUint8(tf + 0),
        value: (ff, tf) => ff.getInt16(tf + 2, !0),
        pos: (ff, tf, If) => ff.getInt32(tf + 4 + 4 * If, !0),
        block: (ff, tf) => ff.getUint32(tf + 16, !0)
      },
      kt = {
        BYTES: 4,
        item: (ff, tf) => ff.getUint16(tf + 0, !0),
        slot: (ff, tf) => ff.getUint8(tf + 2)
      },
      Kt = {
        BYTES: 16,
        target: (ff, tf) => ff.getInt32(tf + 0, !0),
        damage: (ff, tf) => ff.getFloat32(tf + 4, !0),
        UD: (ff, tf) => ff.getFloat32(tf + 8, !0),
        crit: (ff, tf) => ff.getUint8(tf + 12)
      },
      lt = {
        BYTES: 4,
        slot: (ff, tf) => ff.getUint16(tf + 0, !0)
      },
      Bt = {
        BYTES: 20,
        what: (ff, tf) => ff.getUint8(tf + 0),
        value: (ff, tf) => ff.getInt16(tf + 2, !0),
        pos: (ff, tf, If) => ff.getInt32(tf + 4 + 4 * If, !0),
        block: (ff, tf) => ff.getUint32(tf + 16, !0)
      },
      Qt = {
        BYTES: 12,
        serverId: (ff, tf) => ff.getInt32(tf + 0, !0),
        index: (ff, tf) => ff.getUint32(tf + 4, !0),
        what: (ff, tf) => ff.getUint16(tf + 8, !0)
      },
      Yt = {
        BYTES: 24,
        cx: (ff, tf) => ff.getInt32(tf + 0, !0),
        cy: (ff, tf) => ff.getInt32(tf + 4, !0),
        cz: (ff, tf) => ff.getInt32(tf + 8, !0),
        slot: (ff, tf) => ff.getUint32(tf + 12, !0),
        generation: (ff, tf) => ff.getUint32(tf + 16, !0),
        flags: (ff, tf) => ff.getUint32(tf + 20, !0)
      },
      At = {
        BYTES: 44,
        pos: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        sound: (ff, tf) => ff.getUint16(tf + 24, !0),
        flags: (ff, tf) => ff.getUint16(tf + 26, !0),
        handle: (ff, tf) => ff.getUint32(tf + 28, !0),
        volume: (ff, tf) => ff.getFloat32(tf + 32, !0),
        rate: (ff, tf) => ff.getFloat32(tf + 36, !0),
        refDist: (ff, tf) => ff.getFloat32(tf + 40, !0)
      },
      St = {
        BYTES: 28,
        pos: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        handle: (ff, tf) => ff.getUint32(tf + 24, !0)
      },
      Vt = {
        BYTES: 16,
        handle: (ff, tf) => ff.getUint32(tf + 0, !0),
        volume: (ff, tf) => ff.getFloat32(tf + 4, !0),
        rate: (ff, tf) => ff.getFloat32(tf + 8, !0),
        refDist: (ff, tf) => ff.getFloat32(tf + 12, !0)
      },
      jt = {
        BYTES: 12,
        handle: (ff, tf) => ff.getUint32(tf + 0, !0),
        to: (ff, tf) => ff.getFloat32(tf + 4, !0),
        ms: (ff, tf) => ff.getUint16(tf + 8, !0),
        flags: (ff, tf) => ff.getUint16(tf + 10, !0)
      },
      Rt = {
        BYTES: 4,
        handle: (ff, tf) => ff.getUint32(tf + 0, !0)
      },
      Pt = {
        BYTES: 8,
        reason: (ff, tf) => ff.getUint8(tf + 0),
        code: (ff, tf) => ff.getUint8(tf + 1),
        version: (ff, tf) => ff.getUint32(tf + 4, !0)
      },
      yt = {
        BYTES: 4,
        key: (ff, tf) => ff.getUint8(tf + 0),
        tag: (ff, tf) => ff.getUint8(tf + 1)
      },
      mt = {
        BYTES: 16,
        save: (ff, tf) => ff.getUint32(tf + 0, !0),
        index: (ff, tf) => ff.getUint32(tf + 4, !0),
        ptr: (ff, tf) => ff.getUint32(tf + 8, !0),
        len: (ff, tf) => ff.getUint32(tf + 12, !0)
      },
      ht = {
        BYTES: 16,
        save: (ff, tf) => ff.getUint32(tf + 0, !0),
        kind: (ff, tf) => ff.getUint8(tf + 4),
        parts: (ff, tf) => ff.getUint32(tf + 8, !0),
        bytes: (ff, tf) => ff.getUint32(tf + 12, !0)
      },
      vt = {
        BYTES: 4,
        totalTicks: (ff, tf) => ff.getUint32(tf + 0, !0)
      },
      Nt = {
        BYTES: 24,
        what: (ff, tf) => ff.getUint8(tf + 0),
        int: (ff, tf) => ff.getInt32(tf + 4, !0),
        x: (ff, tf) => ff.getFloat64(tf + 8, !0),
        y: (ff, tf) => ff.getFloat64(tf + 16, !0)
      },
      Gt = {
        BYTES: 8,
        what: (ff, tf) => ff.getUint8(tf + 0),
        kind: (ff, tf) => ff.getUint8(tf + 1),
        save: (ff, tf) => ff.getUint32(tf + 4, !0)
      },
      Zt = {
        BYTES: 4,
        Xn: (ff, tf) => ff.getUint16(tf + 0, !0)
      },
      xt = {
        BYTES: 360,
        eye: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        localPos: (ff, tf, If) => ff.getFloat64(tf + 24 + 8 * If, !0),
        Mff: (ff, tf, If) => ff.getFloat64(tf + 48 + 8 * If, !0),
        viewProj: (ff, tf, If) => ff.getFloat32(tf + 72 + 4 * If, !0),
        origin: (ff, tf, If) => ff.getInt32(tf + 136 + 4 * If, !0),
        heading: (ff, tf) => ff.getFloat32(tf + 148, !0),
        pitch: (ff, tf) => ff.getFloat32(tf + 152, !0),
        tanHalfFovX: (ff, tf) => ff.getFloat32(tf + 156, !0),
        tanHalfFovY: (ff, tf) => ff.getFloat32(tf + 160, !0),
        viewportCss: (ff, tf, If) => ff.getFloat32(tf + 164 + 4 * If, !0),
        localVel: (ff, tf, If) => ff.getFloat32(tf + 172 + 4 * If, !0),
        actionDir: (ff, tf, If) => ff.getFloat32(tf + 184 + 4 * If, !0),
        localId: (ff, tf) => ff.getInt32(tf + 196, !0),
        playerFlags: (ff, tf) => ff.getUint32(tf + 200, !0),
        targetBlock: (ff, tf, If) => ff.getInt32(tf + 204 + 4 * If, !0),
        targetAdjacent: (ff, tf, If) => ff.getInt32(tf + 216 + 4 * If, !0),
        targetBlockId: (ff, tf) => ff.getUint32(tf + 228, !0),
        targetNormal: (ff, tf, If) => ff.getInt8(tf + 232 + 1 * If),
        targetFlags: (ff, tf) => ff.getUint8(tf + 235),
        pickedEntity: (ff, tf) => ff.getInt32(tf + 236, !0),
        breakingPos: (ff, tf, If) => ff.getInt32(tf + 240 + 4 * If, !0),
        breakingProgress: (ff, tf) => ff.getFloat32(tf + 252, !0),
        Gk: (ff, tf) => ff.getUint16(tf + 256, !0),
        selectedSlot: (ff, tf) => ff.getUint8(tf + 258),
        heldFlags: (ff, tf) => ff.getUint8(tf + 259),
        heldAttrVersion: (ff, tf) => ff.getUint32(tf + 260, !0),
        inventoryVersion: (ff, tf) => ff.getUint32(tf + 264, !0),
        effectsVersion: (ff, tf) => ff.getUint32(tf + 268, !0),
        entitiesVersion: (ff, tf) => ff.getUint32(tf + 272, !0),
        entRenderPtr: (ff, tf) => ff.getUint32(tf + 276, !0),
        entCapacity: (ff, tf) => ff.getUint32(tf + 280, !0),
        frameMs: (ff, tf) => ff.getFloat32(tf + 284, !0),
        fps: (ff, tf) => ff.getFloat32(tf + 288, !0),
        entVisPtr: (ff, tf) => ff.getUint32(tf + 292, !0),
        momentumFrac: (ff, tf) => ff.getFloat32(tf + 296, !0),
        chunkSlotsPtr: (ff, tf) => ff.getUint32(tf + 300, !0),
        chunkSlotsLen: (ff, tf) => ff.getUint32(tf + 304, !0),
        walkThroughPtr: (ff, tf) => ff.getUint32(tf + 308, !0),
        walkThroughLen: (ff, tf) => ff.getUint32(tf + 312, !0),
        audioViewPtr: (ff, tf) => ff.getUint32(tf + 316, !0),
        inventoryViewPtr: (ff, tf) => ff.getUint32(tf + 320, !0),
        eventOverflowGen: (ff, tf) => ff.getUint32(tf + 324, !0),
        eventOverflowMask: (ff, tf) => ff.getUint32(tf + 328, !0),
        promptEntity: (ff, tf) => ff.getInt32(tf + 332, !0),
        replayViewPtr: (ff, tf) => ff.getUint32(tf + 336, !0),
        slotIcon: (ff, tf) => ff.getUint32(tf + 340, !0),
        localDeaths: (ff, tf) => ff.getUint32(tf + 344, !0),
        cameraFar: (ff, tf) => ff.getFloat32(tf + 348, !0),
        gliderBoostFuel: (ff, tf) => ff.getUint32(tf + 352, !0),
        interactLabel: (ff, tf) => ff.getUint16(tf + 356, !0),
        interactIcon: (ff, tf) => ff.getUint16(tf + 358, !0)
      },
      it = {
        BYTES: 16,
        voxelsPtr: (ff, tf) => ff.getUint32(tf + 0, !0),
        version: (ff, tf) => ff.getUint32(tf + 4, !0),
        generation: (ff, tf) => ff.getUint32(tf + 8, !0),
        held: (ff, tf) => ff.getUint32(tf + 12, !0)
      },
      Mt = {
        BYTES: 64,
        listener: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        forward: (ff, tf, If) => ff.getFloat32(tf + 24 + 4 * If, !0),
        up: (ff, tf, If) => ff.getFloat32(tf + 36 + 4 * If, !0),
        dropped: (ff, tf) => ff.getUint32(tf + 48, !0),
        unfollowed: (ff, tf) => ff.getUint32(tf + 52, !0),
        underwater: (ff, tf) => ff.getUint32(tf + 56, !0),
        waterNear: (ff, tf) => ff.getUint32(tf + 60, !0)
      },
      Wt = {
        BYTES: 8,
        item: (ff, tf) => ff.getUint16(tf + 0, !0),
        amount: (ff, tf) => ff.getUint16(tf + 2, !0),
        attrVersion: (ff, tf) => ff.getUint32(tf + 4, !0)
      },
      qt = {
        BYTES: 76,
        version: (ff, tf) => ff.getUint32(tf + 0, !0),
        state: (ff, tf) => ff.getUint8(tf + 4),
        cameraMode: (ff, tf) => ff.getUint8(tf + 5),
        tD: (ff, tf) => ff.getUint32(tf + 8, !0),
        totalTicks: (ff, tf) => ff.getUint32(tf + 12, !0),
        speed: (ff, tf) => ff.getFloat32(tf + 16, !0),
        markIn: (ff, tf) => ff.getUint32(tf + 20, !0),
        markOut: (ff, tf) => ff.getUint32(tf + 24, !0),
        editVersion: (ff, tf) => ff.getUint32(tf + 28, !0),
        drops: (ff, tf, If) => ff.getUint32(tf + 32 + 4 * If, !0)
      },
      gt = {
        BYTES: 6,
        flags: (ff, tf) => ff.getUint8(tf + 0),
        harvestType: (ff, tf) => ff.getUint8(tf + 1),
        harvestLevel: (ff, tf) => ff.getUint8(tf + 2),
        attachedTop: (ff, tf) => ff.getUint16(tf + 4, !0)
      },
      pt = {
        BYTES: 3,
        flags: (ff, tf) => ff.getUint8(tf + 0),
        harvests: (ff, tf) => ff.getUint8(tf + 1),
        level: (ff, tf) => ff.getUint8(tf + 2)
      },
      Ft = {
        BYTES: 12,
        item: (ff, tf) => ff.getUint32(tf + 0, !0),
        amount: (ff, tf) => ff.getFloat64(tf + 4, !0)
      },
      Ht = {
        BYTES: 16,
        recipes: (ff, tf) => ff.getUint32(tf + 0, !0),
        ingredients: (ff, tf) => ff.getUint32(tf + 4, !0),
        craftAllTimes: (ff, tf) => ff.getUint32(tf + 8, !0),
        flags: (ff, tf) => ff.getUint32(tf + 12, !0)
      },
      fI = {
        BYTES: 10,
        item: (ff, tf) => ff.getUint16(tf + 0, !0),
        recipe: (ff, tf) => ff.getUint16(tf + 2, !0),
        produces: (ff, tf) => ff.getUint16(tf + 4, !0),
        requires: (ff, tf) => ff.getUint16(tf + 6, !0),
        flags: (ff, tf) => ff.getUint8(tf + 8)
      },
      tI = {
        BYTES: 4,
        amount: (ff, tf) => ff.getUint16(tf + 0, !0),
        items: (ff, tf) => ff.getUint16(tf + 2, !0)
      },
      II = {
        BYTES: 8,
        amount: (ff, tf) => ff.getUint32(tf + 0, !0),
        item: (ff, tf) => ff.getUint16(tf + 4, !0),
        from: (ff, tf) => ff.getUint16(tf + 6, !0)
      },
      bI = {
        BYTES: 16,
        serverId: (ff, tf) => ff.getInt32(tf + 0, !0),
        len: (ff, tf) => ff.getUint32(tf + 4, !0),
        kind: (ff, tf) => ff.getUint16(tf + 8, !0),
        variation: (ff, tf) => ff.getUint16(tf + 10, !0),
        pose: (ff, tf) => ff.getUint8(tf + 12),
        meta: (ff, tf) => ff.getUint8(tf + 13),
        mesh: (ff, tf) => ff.getUint8(tf + 14),
        flags: (ff, tf) => ff.getUint8(tf + 15)
      },
      eI = {
        BYTES: 104,
        terrainOpaque: (ff, tf) => ff.getUint32(tf + 0, !0),
        terrainTransparent: (ff, tf) => ff.getUint32(tf + 4, !0),
        terrainPack: (ff, tf) => ff.getUint32(tf + 8, !0),
        earthSky: (ff, tf) => ff.getUint32(tf + 12, !0),
        skyMeshes: (ff, tf) => ff.getUint32(tf + 16, !0),
        regular: (ff, tf) => ff.getUint32(tf + 20, !0),
        thin: (ff, tf) => ff.getUint32(tf + 24, !0),
        line: (ff, tf) => ff.getUint32(tf + 28, !0),
        text: (ff, tf) => ff.getUint32(tf + 32, !0),
        particles: (ff, tf) => ff.getUint32(tf + 36, !0),
        terrainParts: (ff, tf) => ff.getUint32(tf + 40, !0),
        terrainCompiling: (ff, tf) => ff.getUint32(tf + 44, !0),
        ringCopiesMax: (ff, tf) => ff.getUint32(tf + 48, !0),
        ringBusyWrites: (ff, tf) => ff.getUint32(tf + 52, !0),
        glCalls: (ff, tf) => ff.getUint32(tf + 56, !0),
        glDraws: (ff, tf) => ff.getUint32(tf + 60, !0),
        glBufferBinds: (ff, tf) => ff.getUint32(tf + 64, !0),
        glRangeBinds: (ff, tf) => ff.getUint32(tf + 68, !0),
        glAttributes: (ff, tf) => ff.getUint32(tf + 72, !0),
        glUniforms: (ff, tf) => ff.getUint32(tf + 76, !0),
        glBufferWrites: (ff, tf) => ff.getUint32(tf + 80, !0),
        glBufferBytes: (ff, tf) => ff.getUint32(tf + 84, !0),
        glTextureUploads: (ff, tf) => ff.getUint32(tf + 88, !0),
        glTextureBytes: (ff, tf) => ff.getUint32(tf + 92, !0),
        glPrograms: (ff, tf) => ff.getUint32(tf + 96, !0),
        glTextureBinds: (ff, tf) => ff.getUint32(tf + 100, !0)
      },
      LI = {
        BYTES: 16,
        fov: (ff, tf) => ff.getFloat32(tf + 0, !0),
        baseFov: (ff, tf) => ff.getFloat32(tf + 4, !0),
        aspect: (ff, tf) => ff.getFloat32(tf + 8, !0),
        bodyHeading: (ff, tf) => ff.getFloat32(tf + 12, !0)
      },
      nI = {
        BYTES: 32,
        eye: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        heading: (ff, tf) => ff.getFloat32(tf + 24, !0),
        pitch: (ff, tf) => ff.getFloat32(tf + 28, !0)
      },
      EI = {
        BYTES: 48,
        feet: (ff, tf, If) => ff.getFloat64(tf + 0 + 8 * If, !0),
        eyeHeight: (ff, tf) => ff.getFloat32(tf + 24, !0),
        heading: (ff, tf) => ff.getFloat32(tf + 28, !0),
        headingIsDrawn: (ff, tf) => ff.getUint32(tf + 32, !0),
        pitch: (ff, tf) => ff.getFloat32(tf + 36, !0),
        lookHeading: (ff, tf) => ff.getFloat32(tf + 40, !0),
        armourWorn: (ff, tf) => ff.getUint32(tf + 44, !0)
      },
      aI = 32,
      dI = 63,
      cI = {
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

    function sI(ff, tf, If, bf, ef) {
      var Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af;
      switch (ff) {
        case 32:
          return 4 === bf && (null === (Lf = ef.tickEnd) || void 0 === Lf || Lf.call(ef, Jt.tD(tf, If)), !0);
        case 33:
          return 12 === bf && (null === (nf = ef.entitySpawned) || void 0 === nf || nf.call(ef, rt.serverId(tf, If), rt.index(tf, If), rt.kind(tf, If)), !0);
        case 34:
          return 12 === bf && (null === (Ef = ef.entityDespawned) || void 0 === Ef || Ef.call(ef, rt.serverId(tf, If), rt.index(tf, If), rt.kind(tf, If)), !0);
        case 39:
          return !(bf < 20) && (null === (af = ef.changeBlockFail) || void 0 === af || af.call(ef, Tt.pos(tf, If, 0), Tt.pos(tf, If, 1), Tt.pos(tf, If, 2), Tt.actual(tf, If), Tt.dataLen(tf, If), If + 20, bf - 20), !0);
        case 46:
          return 0 === bf && (null === (df = ef.changeBlockFailEnd) || void 0 === df || df.call(ef), !0);
        case 48:
          return 20 === bf && (null === (sf = ef.inventoryEvent) || void 0 === sf || sf.call(ef, Ot.what(tf, If), Ot.value(tf, If), Ot.pos(tf, If, 0), Ot.pos(tf, If, 1), Ot.pos(tf, If, 2), Ot.block(tf, If)), !0);
        case 49:
          return 4 === bf && (null === (Df = ef.heldItemChanged) || void 0 === Df || Df.call(ef, kt.item(tf, If), kt.slot(tf, If)), !0);
        case 50:
          return 16 === bf && (null === (zf = ef.shotDamage) || void 0 === zf || zf.call(ef, Kt.target(tf, If), Kt.damage(tf, If), Kt.UD(tf, If), Kt.crit(tf, If)), !0);
        case 51:
          return !(bf < 4) && (null === (uf = ef.enchantOffer) || void 0 === uf || uf.call(ef, lt.slot(tf, If), If + 4, bf - 4), !0);
        case 52:
          return !(bf < 20) && (null === (Xf = ef.uiEvent) || void 0 === Xf || Xf.call(ef, Bt.what(tf, If), Bt.value(tf, If), Bt.pos(tf, If, 0), Bt.pos(tf, If, 1), Bt.pos(tf, If, 2), Bt.block(tf, If), If + 20, bf - 20), !0);
        case 53:
          return 12 === bf && (null === (of = ef.entityInfoChanged) || void 0 === of || of.call(ef, Qt.serverId(tf, If), Qt.index(tf, If), Qt.what(tf, If)), !0);
        case 55:
          return 24 === bf && (null === (Cf = ef.chunkSlot) || void 0 === Cf || Cf.call(ef, Yt.cx(tf, If), Yt.cy(tf, If), Yt.cz(tf, If), Yt.slot(tf, If), Yt.generation(tf, If), Yt.flags(tf, If)), !0);
        case 40:
          return 44 === bf && (null === (wf = ef.playSound) || void 0 === wf || wf.call(ef, At.pos(tf, If, 0), At.pos(tf, If, 1), At.pos(tf, If, 2), At.sound(tf, If), At.flags(tf, If), At.handle(tf, If), At.volume(tf, If), At.rate(tf, If), At.refDist(tf, If)), !0);
        case 41:
          return 28 === bf && (null === (Uf = ef.soundPos) || void 0 === Uf || Uf.call(ef, St.pos(tf, If, 0), St.pos(tf, If, 1), St.pos(tf, If, 2), St.handle(tf, If)), !0);
        case 42:
          return 16 === bf && (null === (Jf = ef.soundSet) || void 0 === Jf || Jf.call(ef, Vt.handle(tf, If), Vt.volume(tf, If), Vt.rate(tf, If), Vt.refDist(tf, If)), !0);
        case 43:
          return 12 === bf && (null === (rf = ef.soundFade) || void 0 === rf || rf.call(ef, jt.handle(tf, If), jt.to(tf, If), jt.ms(tf, If), jt.flags(tf, If)), !0);
        case 44:
          return 4 === bf && (null === (Tf = ef.soundStop) || void 0 === Tf || Tf.call(ef, Rt.handle(tf, If)), !0);
        case 45:
          return 0 === bf && (null === (Of = ef.soundReset) || void 0 === Of || Of.call(ef), !0);
        case 56:
          return 8 === bf && (null === (kf = ef.replayFailed) || void 0 === kf || kf.call(ef, Pt.reason(tf, If), Pt.code(tf, If), Pt.version(tf, If)), !0);
        case 57:
          return !(bf < 4) && (null === (Kf = ef.replayOption) || void 0 === Kf || Kf.call(ef, yt.key(tf, If), yt.tag(tf, If), If + 4, bf - 4), !0);
        case 58:
          return 16 === bf && (null === (lf = ef.replayFilePart) || void 0 === lf || lf.call(ef, mt.save(tf, If), mt.index(tf, If), mt.ptr(tf, If), mt.len(tf, If)), !0);
        case 59:
          return 16 === bf && (null === (Bf = ef.replayFileReady) || void 0 === Bf || Bf.call(ef, ht.save(tf, If), ht.kind(tf, If), ht.parts(tf, If), ht.bytes(tf, If)), !0);
        case 60:
          return !(bf < 4) && (null === (Qf = ef.replayOpened) || void 0 === Qf || Qf.call(ef, vt.totalTicks(tf, If), If + 4, bf - 4), !0);
        case 61:
          return !(bf < 24) && (null === (Yf = ef.replayUiEvent) || void 0 === Yf || Yf.call(ef, Nt.what(tf, If), Nt.int(tf, If), Nt.x(tf, If), Nt.y(tf, If), If + 24, bf - 24), !0);
        case 62:
          return 8 === bf && (null === (Af = ef.recorderEvent) || void 0 === Af || Af.call(ef, Gt.what(tf, If), Gt.kind(tf, If), Gt.save(tf, If)), !0);
        default:
          return !1
      }
    }
    const DI = {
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
    let zI = new Uint8Array(0);

    function uI(ff) {
      return zI.buffer !== ff.buffer && (zI = new Uint8Array(ff.buffer)), zI
    }

    function XI(ff, tf, If) {
      const bf = ff.xs(66, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint8(bf + 0, If), !0
    }

    function oI(ff, tf, If) {
      const bf = ff.xs(67, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function CI(ff, tf, If) {
      const bf = ff.xs(68, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint8(bf + 0, If), !0
    }

    function wI(ff, tf, If, bf) {
      const ef = ff.xs(69, tf, 4 + bf.length);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
    }

    function UI(ff, tf, If, bf, ef) {
      const Lf = ff.xs(128, tf, 4 + ef.length);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setUint8(Lf + 0, If), nf.setUint16(Lf + 2, bf, !0), uI(nf).set(ef, nf.byteOffset + Lf + 4), !0
    }

    function JI(ff, tf, If) {
      const bf = ff.xs(131, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setInt32(bf + 0, If, !0), !0
    }

    function rI(ff, tf, If) {
      const bf = ff.xs(132, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function TI(ff, tf, If) {
      const bf = ff.xs(133, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function OI(ff, tf, If) {
      const bf = ff.xs(144, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint8(bf + 0, If), !0
    }

    function kI(ff, tf, If, bf, ef) {
      const Lf = ff.xs(145, tf, 12);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setInt32(Lf + 0, If, !0), nf.setInt32(Lf + 4, bf, !0), nf.setInt32(Lf + 8, ef, !0), !0
    }

    function KI(ff, tf, If, bf) {
      const ef = ff.xs(256, tf, 4 + bf.length);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setUint16(ef + 0, If, !0), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
    }

    function lI(ff, tf, If) {
      const bf = ff.xs(258, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint8(bf + 0, If), !0
    }

    function BI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      const df = ff.xs(320, tf, 48 + af.length);
      if (df < 0) return !1;
      const sf = ff.view;
      sf.setUint32(df + 0, If, !0), sf.setUint16(df + 4, bf, !0), sf.setUint16(df + 6, ef, !0), sf.setUint32(df + 8, Lf, !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 12 + 8 * Df, nf[Df], !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat32(df + 36 + 4 * Df, Ef[Df], !0);
      return uI(sf).set(af, sf.byteOffset + df + 48), !0
    }

    function QI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      const df = ff.xs(321, tf, 48 + af.length);
      if (df < 0) return !1;
      const sf = ff.view;
      sf.setUint32(df + 0, If, !0), sf.setInt32(df + 4, bf, !0), sf.setUint16(df + 8, ef, !0), sf.setUint16(df + 10, Lf, !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 12 + 8 * Df, nf[Df], !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat32(df + 36 + 4 * Df, Ef[Df], !0);
      return uI(sf).set(af, sf.byteOffset + df + 48), !0
    }

    function YI(ff, tf, If, bf, ef, Lf, nf) {
      const Ef = ff.xs(322, tf, 44 + nf.length);
      if (Ef < 0) return !1;
      const af = ff.view;
      af.setUint32(Ef + 0, If, !0), af.setUint32(Ef + 4, bf, !0);
      for (let df = 0; df < 3; df++) af.setFloat64(Ef + 8 + 8 * df, ef[df], !0);
      for (let df = 0; df < 3; df++) af.setFloat32(Ef + 32 + 4 * df, Lf[df], !0);
      return uI(af).set(nf, af.byteOffset + Ef + 44), !0
    }

    function AI(ff, tf, If) {
      const bf = ff.xs(323, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function SI(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(324, tf, 32 + Lf.length);
      if (nf < 0) return !1;
      const Ef = ff.view;
      Ef.setUint32(nf + 0, If, !0), Ef.setUint32(nf + 4, bf, !0);
      for (let af = 0; af < 3; af++) Ef.setFloat64(nf + 8 + 8 * af, ef[af], !0);
      return uI(Ef).set(Lf, Ef.byteOffset + nf + 32), !0
    }

    function VI(ff, tf) {
      return !(ff.xs(325, tf, 0) < 0)
    }

    function jI(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(384, tf, 16);
      if (nf < 0) return !1;
      const Ef = ff.view;
      return Ef.setUint32(nf + 0, If, !0), Ef.setUint32(nf + 4, bf, !0), Ef.setFloat32(nf + 8, ef, !0), Ef.setFloat32(nf + 12, Lf, !0), !0
    }

    function RI(ff, tf, If, bf, ef, Lf, nf) {
      const Ef = ff.xs(385, tf, 36 + nf.length);
      if (Ef < 0) return !1;
      const af = ff.view;
      af.setUint32(Ef + 0, If, !0), af.setUint32(Ef + 4, bf, !0);
      for (let df = 0; df < 3; df++) af.setFloat64(Ef + 8 + 8 * df, ef[df], !0);
      return af.setUint32(Ef + 32, Lf, !0), uI(af).set(nf, af.byteOffset + Ef + 36), !0
    }

    function PI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      const df = ff.xs(386, tf, 56 + af.length);
      if (df < 0) return !1;
      const sf = ff.view;
      sf.setUint32(df + 0, If, !0), sf.setUint8(df + 4, bf);
      for (let Df = 0; Df < 4; Df++) sf.setFloat32(df + 8 + 4 * Df, ef[Df], !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 24 + 8 * Df, Lf[Df], !0);
      return sf.setUint32(df + 48, nf, !0), sf.setUint32(df + 52, Ef, !0), uI(sf).set(af, sf.byteOffset + df + 56), !0
    }

    function yI(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
      const df = ff.xs(387, tf, 56);
      if (df < 0) return !1;
      const sf = ff.view;
      sf.setUint32(df + 0, If, !0), sf.setUint16(df + 4, bf, !0), sf.setUint8(df + 6, ef);
      for (let Df = 0; Df < 3; Df++) sf.setFloat64(df + 8 + 8 * Df, Lf[Df], !0);
      for (let Df = 0; Df < 2; Df++) sf.setFloat32(df + 32 + 4 * Df, nf[Df], !0);
      sf.setFloat32(df + 40, Ef, !0);
      for (let Df = 0; Df < 3; Df++) sf.setFloat32(df + 44 + 4 * Df, af[Df], !0);
      return !0
    }

    function mI(ff, tf, If) {
      const bf = ff.xs(388, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function hI(ff, tf, If, bf) {
      const ef = ff.xs(389, tf, 8);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setInt32(ef + 0, If, !0), Lf.setFloat32(ef + 4, bf, !0), !0
    }

    function vI(ff, tf, If, bf) {
      const ef = ff.xs(390, tf, 8);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setInt32(ef + 0, If, !0), Lf.setFloat32(ef + 4, bf, !0), !0
    }

    function NI(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(391, tf, 12);
      if (nf < 0) return !1;
      const Ef = ff.view;
      return Ef.setFloat32(nf + 0, If, !0), Ef.setFloat32(nf + 4, bf, !0), Ef.setUint8(nf + 8, ef), Ef.setUint8(nf + 9, Lf), !0
    }

    function GI(ff, tf, If) {
      const bf = ff.xs(392, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function ZI(ff, tf, If, bf, ef) {
      const Lf = ff.xs(393, tf, 12);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setUint32(Lf + 0, If, !0), nf.setUint16(Lf + 4, bf, !0), nf.setFloat32(Lf + 8, ef, !0), !0
    }

    function xI(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df) {
      const zf = ff.xs(394, tf, 56 + Df.length);
      if (zf < 0) return !1;
      const uf = ff.view;
      uf.setUint32(zf + 0, If, !0), uf.setUint16(zf + 4, bf, !0), uf.setUint8(zf + 6, ef), uf.setUint8(zf + 7, Lf);
      for (let Xf = 0; Xf < 3; Xf++) uf.setFloat64(zf + 8 + 8 * Xf, nf[Xf], !0);
      uf.setFloat32(zf + 32, Ef, !0), uf.setInt32(zf + 36, af, !0);
      for (let Xf = 0; Xf < 3; Xf++) uf.setFloat32(zf + 40 + 4 * Xf, df[Xf], !0);
      return uf.setFloat32(zf + 52, sf, !0), uI(uf).set(Df, uf.byteOffset + zf + 56), !0
    }

    function iI(ff, tf, If) {
      const bf = ff.xs(398, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setUint32(bf + 0, If, !0), !0
    }

    function MI(ff, tf, If, bf, ef) {
      const Lf = ff.xs(399, tf, 12);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setUint32(Lf + 0, If, !0), nf.setUint32(Lf + 4, bf, !0), nf.setFloat32(Lf + 8, ef, !0), !0
    }

    function WI(ff, tf, If) {
      const bf = ff.xs(448, tf, 4);
      if (bf < 0) return !1;
      return ff.view.setFloat32(bf + 0, If, !0), !0
    }

    function qI(ff, tf, If, bf) {
      const ef = ff.xs(450, tf, 12);
      if (ef < 0) return !1;
      const Lf = ff.view;
      for (let nf = 0; nf < 2; nf++) Lf.setFloat32(ef + 0 + 4 * nf, If[nf], !0);
      return Lf.setUint8(ef + 8, bf), !0
    }

    function gI(ff, tf, If, bf) {
      const ef = ff.xs(452, tf, 8);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setFloat32(ef + 0, If, !0), Lf.setUint8(ef + 4, bf), !0
    }

    function pI(ff, tf, If, bf, ef) {
      const Lf = ff.xs(454, tf, 4);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setUint8(Lf + 0, If), nf.setUint8(Lf + 1, bf), nf.setUint8(Lf + 2, ef), !0
    }

    function FI(ff, tf, If, bf) {
      const ef = ff.xs(455, tf, 40);
      if (ef < 0) return !1;
      const Lf = ff.view;
      for (let nf = 0; nf < 9; nf++) Lf.setInt32(ef + 0 + 4 * nf, If[nf], !0);
      return Lf.setUint32(ef + 36, bf, !0), !0
    }

    function HI(ff, tf, If, bf) {
      const ef = ff.xs(456, tf, 8);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setFloat32(ef + 0, If, !0), Lf.setUint8(ef + 4, bf), !0
    }

    function fb(ff, tf, If, bf, ef) {
      const Lf = ff.xs(457, tf, 16);
      if (Lf < 0) return !1;
      const nf = ff.view;
      for (let Ef = 0; Ef < 3; Ef++) nf.setInt32(Lf + 0 + 4 * Ef, If[Ef], !0);
      for (let Ef = 0; Ef < 3; Ef++) nf.setInt8(Lf + 12 + 1 * Ef, bf[Ef]);
      return nf.setUint8(Lf + 15, ef), !0
    }

    function tb(ff, tf, If, bf) {
      const ef = ff.xs(458, tf, 16);
      if (ef < 0) return !1;
      const Lf = ff.view;
      for (let nf = 0; nf < 3; nf++) Lf.setFloat32(ef + 0 + 4 * nf, If[nf], !0);
      return Lf.setFloat32(ef + 12, bf, !0), !0
    }

    function Ib(ff, tf, If, bf) {
      const ef = ff.xs(530, tf, 4 + bf.length);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
    }

    function bb(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(531, tf, 12 + Lf.length);
      if (nf < 0) return !1;
      const Ef = ff.view;
      return Ef.setFloat32(nf + 0, If, !0), Ef.setFloat32(nf + 4, bf, !0), Ef.setUint32(nf + 8, ef, !0), uI(Ef).set(Lf, Ef.byteOffset + nf + 12), !0
    }

    function eb(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(532, tf, 12 + Lf.length);
      if (nf < 0) return !1;
      const Ef = ff.view;
      return Ef.setInt32(nf + 0, If, !0), Ef.setInt32(nf + 4, bf, !0), Ef.setUint32(nf + 8, ef, !0), uI(Ef).set(Lf, Ef.byteOffset + nf + 12), !0
    }

    function Lb(ff, tf, If, bf, ef) {
      const Lf = ff.xs(533, tf, 8 + ef.length);
      if (Lf < 0) return !1;
      const nf = ff.view;
      return nf.setInt32(Lf + 0, If, !0), nf.setInt32(Lf + 4, bf, !0), uI(nf).set(ef, nf.byteOffset + Lf + 8), !0
    }

    function nb(ff, tf) {
      return !(ff.xs(576, tf, 0) < 0)
    }

    function Eb(ff, tf, If, bf, ef, Lf) {
      const nf = ff.xs(577, tf, 36 + Lf.length);
      if (nf < 0) return !1;
      const Ef = ff.view;
      Ef.setUint8(nf + 0, If);
      for (let af = 0; af < 16; af++) Ef.setUint8(nf + 4 + 1 * af, bf[af]);
      for (let af = 0; af < 16; af++) Ef.setUint8(nf + 20 + 1 * af, ef[af]);
      return uI(Ef).set(Lf, Ef.byteOffset + nf + 36), !0
    }

    function ab(ff, tf, If, bf) {
      const ef = ff.xs(578, tf, 4 + bf.length);
      if (ef < 0) return !1;
      const Lf = ff.view;
      return Lf.setUint8(ef + 0, If), uI(Lf).set(bf, Lf.byteOffset + ef + 4), !0
    }

    function db(ff, tf, If, bf, ef, Lf, nf, Ef) {
      const af = ff.xs(579, tf, 36);
      if (af < 0) return !1;
      const df = ff.view;
      return df.setFloat64(af + 0, If, !0), df.setFloat64(af + 8, bf, !0), df.setFloat64(af + 16, ef, !0), df.setFloat64(af + 24, Lf, !0), df.setUint16(af + 32, nf, !0), df.setUint8(af + 34, Ef), !0
    }
    class cb {
      constructor(ff, tf) {
        this.core = ff, this.afterCall = tf
      }
      canModify(ff, tf, If) {
        const bf = this.core.nH(ff, tf, If);
        return this.afterCall(), bf
      }
      terrainBlocked(ff, tf, If, bf, ef) {
        const Lf = this.core.Eff(ff, tf, If, bf, ef);
        return this.afterCall(), Lf
      }
      CD(ff, tf, If, bf) {
        const ef = this.core.sX(ff, tf, If, bf);
        return this.afterCall(), ef
      }
      blockData(ff, tf, If) {
        const bf = this.core.IG(ff, tf, If);
        return this.afterCall(), bf
      }
      cameraSweep(ff, tf, If, bf, ef, Lf, nf) {
        const Ef = this.core.IH(ff, tf, If, bf, ef, Lf, nf);
        return this.afterCall(), Ef
      }
      hasServerTarget(ff) {
        const tf = this.core.J9(ff);
        return this.afterCall(), tf
      }
      entityInteractable(ff) {
        const tf = this.core.i4(ff);
        return this.afterCall(), tf
      }
      entityCrouching(ff) {
        const tf = this.core.o4(ff);
        return this.afterCall(), tf
      }
      entityDrawn(ff) {
        const tf = this.core.O4(ff);
        return this.afterCall(), tf
      }
      predictServerPosition(ff, tf, If, bf) {
        const ef = this.core.B_(ff, tf, If, bf);
        return this.afterCall(), ef
      }
      setOtherEntitySetting(ff, tf, If) {
        const bf = this.core.u6(ff, tf, If);
        return this.afterCall(), bf
      }
      entityInfoBatch(ff) {
        const tf = this.core.K4(ff);
        return this.afterCall(), tf
      }
      entityName(ff) {
        const tf = this.core.hN(ff);
        return this.afterCall(), tf
      }
      hasEffect(ff, tf) {
        const If = this.core.iN(ff, tf);
        return this.afterCall(), If
      }
      scratchPtr() {
        const ff = this.core.x_();
        return this.afterCall(), ff
      }
      invSwap(ff, tf) {
        const If = this.core.e_(ff, tf);
        return this.afterCall(), If
      }
      invMove(ff, tf, If) {
        const bf = this.core.Z2(ff, tf, If);
        return this.afterCall(), bf
      }
      invQuickMove(ff, tf, If, bf) {
        const ef = this.core.N7(ff, tf, If, bf);
        return this.afterCall(), ef
      }
      invRemove(ff, tf, If) {
        const bf = this.core.b_(ff, tf, If);
        return this.afterCall(), bf
      }
      invEnchant(ff, tf, If, bf, ef) {
        const Lf = this.core.G9(ff, tf, If, bf, ef);
        return this.afterCall(), Lf
      }
      craft(ff, tf, If) {
        const bf = this.core.craft(ff, tf, If);
        return this.afterCall(), bf
      }
      salvage(ff, tf, If) {
        const bf = this.core.salvage(ff, tf, If);
        return this.afterCall(), bf
      }
      selectSlot(ff) {
        const tf = this.core.i_(ff);
        return this.afterCall(), tf
      }
      closeChest() {
        const ff = this.core.DH();
        return this.afterCall(), ff
      }
      itemAttributesBatch(ff) {
        const tf = this.core.L_(ff);
        return this.afterCall(), tf
      }
      itemNames() {
        const ff = this.core.fS();
        return this.afterCall(), ff
      }
      blockProps() {
        const ff = this.core.mF();
        return this.afterCall(), ff
      }
      itemProps() {
        const ff = this.core.n_();
        return this.afterCall(), ff
      }
      salvageRecipe(ff) {
        const tf = this.core.N_(ff);
        return this.afterCall(), tf
      }
      craftingView(ff, tf, If) {
        const bf = this.core.RH(ff, tf, If);
        return this.afterCall(), bf
      }
      directorView() {
        const ff = this.core.pH();
        return this.afterCall(), ff
      }
      directorDefaultPose() {
        const ff = this.core.ZH();
        return this.afterCall(), ff
      }
      directorEntity(ff) {
        const tf = this.core.iH(ff);
        return this.afterCall(), tf
      }
      directorPose(ff, tf, If, bf, ef, Lf) {
        const nf = this.core.WH(ff, tf, If, bf, ef, Lf);
        return this.afterCall(), nf
      }
      passTimings(ff) {
        const tf = this.core.r_(ff);
        return this.afterCall(), tf
      }
      drawCensus() {
        const ff = this.core.f4();
        return this.afterCall(), ff
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);