export const id = 106;
export const ids = [106];
export const modules = {
  5964: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      $: () => Mx,
      $b: () => Kx,
      B: () => Jx,
      Bb: () => ex,
      Cb: () => Ax,
      D: () => rx,
      F: () => hx,
      G: () => Px,
      Gb: () => bx,
      Hb: () => Gx,
      J: () => vx,
      Jb: () => px,
      K: () => ix,
      Kb: () => wx,
      M: () => Xx,
      N: () => ox,
      Nb: () => Rx,
      P: () => Dx,
      Pb: () => qx,
      S: () => tx,
      Sb: () => Lx,
      U: () => zx,
      W: () => Sx,
      Wb: () => ux,
      Y: () => Nx,
      Yb: () => dx,
      _: () => jx,
      _b: () => Zx,
      b: () => Tx,
      bb: () => mx,
      cb: () => sx,
      d: () => fx,
      dc: () => yx,
      f: () => kx,
      fb: () => Qx,
      j: () => ax,
      jb: () => nx,
      l: () => Cx,
      lb: () => Bx,
      n: () => Ix,
      o: () => Fx,
      ob: () => Vx,
      qb: () => Ux,
      s: () => gx,
      t: () => Yx,
      ub: () => lx,
      v: () => Wx,
      x: () => cx,
      xb: () => Ex
    });
    const rx = 32,
      Kx = 33.333333333333336,
      hx = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      cx = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Jx = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      tx = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sx = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Dx = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      ox = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ix = 14,
      Xx = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      Ix = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      jx = 8,
      Nx = 1,
      Ax = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      fx = 6,
      Tx = 1,
      ax = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Px = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      zx = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Wx = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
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
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Yx = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Fx = 4,
      ux = 4,
      dx = 65535,
      Gx = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      bx = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Mx = 88,
      Qx = 0,
      mx = 24,
      sx = 48,
      nx = 80,
      lx = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      ex = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      px = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ex = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Rx = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ux = 65535,
      qx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Lx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Vx = 2,
      wx = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Bx = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Zx = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      gx = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Cx = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      kx = 8,
      yx = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      vx = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5956: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      $: () => rx.D,
      A: () => jH,
      Bb: () => KH,
      Bc: () => cH,
      C: () => yx,
      Cc: () => rx.ub,
      Cd: () => Lx,
      D: () => rx.l,
      Dc: () => rx.xb,
      E: () => Sx,
      Eb: () => rx.M,
      Ec: () => rx.Bb,
      Fb: () => rx.S,
      Fd: () => Zx,
      G: () => rx.n,
      H: () => xH,
      Hb: () => Kx.d,
      Hd: () => Bx,
      Ib: () => Fx,
      Ic: () => vx,
      K: () => rx.o,
      Kb: () => px,
      Kc: () => rx.Gb,
      Lc: () => rx.Hb,
      Ld: () => SH,
      Mc: () => rx.Jb,
      Nb: () => Mx,
      O: () => Cx,
      Ob: () => Gx,
      Pc: () => rx.Nb,
      Pd: () => AH,
      Qc: () => rx.Pb,
      R: () => rx.v,
      Rb: () => rx.U,
      S: () => rx.x,
      Sb: () => Qx,
      Sd: () => Px,
      Tc: () => rx.Sb,
      U: () => rx.B,
      V: () => ox,
      Vc: () => ix,
      Vd: () => gx,
      Wb: () => zx,
      X: () => Tx,
      Xb: () => tH,
      Zb: () => ax,
      Zc: () => dx,
      Zd: () => lx,
      _c: () => rx.Wb,
      ab: () => rx.F,
      ac: () => XH,
      bb: () => Ux,
      be: () => nx,
      cc: () => Kx.i,
      cd: () => rx.Yb,
      d: () => rH,
      e: () => Nx,
      eb: () => JH,
      ed: () => rx.$b,
      ee: () => sx,
      f: () => jx,
      g: () => oH,
      gc: () => fx,
      h: () => ux,
      hb: () => Dx,
      hc: () => hH,
      hd: () => hx,
      ic: () => rx.$,
      ie: () => tx,
      j: () => Yx,
      jb: () => rx.G,
      l: () => rx.f,
      ld: () => Ax,
      le: () => ex,
      m: () => IH,
      mb: () => Vx,
      mc: () => rx.bb,
      nc: () => rx.cb,
      nd: () => DH,
      oc: () => rx.fb,
      pe: () => fH,
      q: () => bx,
      qb: () => HH,
      qc: () => rx.jb,
      rb: () => kx,
      rd: () => Rx,
      s: () => cx,
      tc: () => rx.qb,
      te: () => Ix,
      ud: () => qx,
      vb: () => rx.K,
      vc: () => NH,
      w: () => mx,
      wd: () => Ex,
      yb: () => OH,
      yc: () => iH,
      yd: () => wx
    });
    var rx = Ox(5964),
      Kx = Ox(3594);
    const hx = Math.round(1e3 / rx.$b),
      cx = 4,
      Jx = 2;

    function tx() {
      return crypto.getRandomValues(new Uint32Array(Jx))
    }
    const Sx = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Dx = 16,
      ox = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      ix = 3,
      Xx = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Ix(xx) {
      return (xx.nametagsHidden ? Wx.NametagsHidden : 0) | (xx.crouchToggle ? Wx.CrouchToggle : 0) | (xx.bhopDisabled ? Wx.BhopDisabled : 0) | (xx.disableBobbing ? Wx.DisableBobbing : 0) | (xx.hitFreezeOff ? Wx.HitFreezeOff : 0) | (xx.hitFreezeFull ? Wx.HitFreezeFull : 0) | (null !== xx.ezTowering ? Wx.EzTowering : 0) | ("jump" === xx.ezTowering ? Wx.EzTowerJump : 0) | (xx.ezBridging ? Wx.EzBridging : 0) | (xx.showChunkBorders ? Wx.ShowChunkBorders : 0) | (xx.touchWalk ? Wx.TouchWalk : 0) | (xx.edgeGuard ? Wx.EdgeGuard : 0) | (xx.edgeGuardLong ? Wx.EdgeGuardLong : 0)
    }
    const jx = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Nx = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Ax = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      fx = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Tx = 5,
      ax = 4294967295;

    function Px(xx) {
      const Hx = {
        off: 0,
        lit: Xx.CellLight,
        all: Xx.CellLight | Xx.CellLightUnlit
      } [xx.cellLight];
      return (xx.showFog ? Xx.ShowFog : 0) | (xx.lighting ? Xx.Lighting : 0) | (xx.chunkFade ? Xx.ChunkFade : 0) | Hx
    }
    const zx = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Wx = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      Yx = {
        Release: 1,
        KeepTouches: 2
      },
      Fx = {
        Point: 1,
        Stamped: 2
      },
      ux = {
        Add: 1,
        Clear: 2
      },
      dx = 1,
      Gx = 8,
      bx = 16777215,
      Mx = 4,
      Qx = {
        Resume: 1
      },
      mx = {
        Held: 1
      };

    function sx(xx, Hx) {
      return (xx | Hx << 8) >>> 0
    }

    function nx(xx) {
      return 255 & xx
    }

    function lx(xx) {
      return xx >>> 8
    }

    function ex(xx) {
      return xx + 3 & -4
    }
    const px = 16777216,
      Ex = 20;
    const Rx = 8,
      Ux = 8,
      qx = 16777216,
      Lx = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Vx = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      wx = 16,
      Bx = {
        Lost: 0,
        Gone: 1
      },
      Zx = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function gx(xx) {
      return xx === Zx.WorldgenSeed || xx === Zx.Generate
    }
    const Cx = 4,
      kx = 99,
      yx = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      vx = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      xH = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      HH = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      OH = 12,
      rH = 16,
      KH = 4,
      hH = 12,
      cH = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      JH = 4,
      tH = 8,
      SH = 8,
      DH = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      oH = {
        Crit: 1,
        HitSelf: 2
      },
      iH = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      XH = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      IH = 12,
      jH = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      NH = 67108864;

    function AH(xx) {
      for (const [Hx, Ox] of Object.entries(rx.l))
        if (Ox === xx) return Hx;
      return `Unknown${xx}`
    }

    function fH(xx) {
      return {
        status: xx[rx.F.Status],
        lastError: xx[rx.F.LastError],
        lastErrorDetail: xx[rx.F.LastErrorDetail],
        errorCount: xx[rx.F.ErrorCount],
        frameIndex: xx[rx.F.FrameIndex],
        tickIndex: xx[rx.F.TickIndex],
        renderPending: xx[rx.F.RenderPending],
        firstView: xx[rx.F.FirstView],
        chunksCancelled: xx[rx.F.ChunksCancelled]
      }
    }
  },
  5948: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      e: () => hx,
      i: () => Kx
    });
    var rx = Ox(5956);

    function Kx(xx) {
      return "none" !== xx
    }

    function hx(xx, Hx) {
      if (!xx) return "none";
      switch (Hx) {
        case rx.U.Drawn:
          return "drawn";
        case rx.U.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function cx(xx) {
      return "drawn" === xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);