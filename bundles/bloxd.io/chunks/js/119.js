export const id = 119;
export const ids = [119];
export const modules = {
  6830: (xx, px, gx) => {
    gx.d(px, {
      $: () => hx,
      $b: () => Px,
      A: () => Fx,
      B: () => Zx,
      Bb: () => Vx,
      Cb: () => Qx,
      F: () => Ux,
      Fb: () => tx,
      Gb: () => Kx,
      Hb: () => cx,
      J: () => qx,
      Kb: () => Bx,
      M: () => Ax,
      Nb: () => Hx,
      Ob: () => Wx,
      Q: () => ax,
      Qb: () => ux,
      Rb: () => Ox,
      S: () => wx,
      Sb: () => Mx,
      Tb: () => Gx,
      U: () => sx,
      Ub: () => Tx,
      W: () => kx,
      Xb: () => Cx,
      Yb: () => rx,
      Z: () => fx,
      c: () => dx,
      cb: () => zx,
      dc: () => Rx,
      eb: () => Ix,
      f: () => vx,
      gb: () => lx,
      hb: () => ex,
      i: () => jx,
      jb: () => yx,
      l: () => Yx,
      nb: () => Dx,
      p: () => Ex,
      q: () => Nx,
      r: () => Lx,
      rb: () => Xx,
      s: () => mx,
      v: () => ox,
      vb: () => Jx,
      x: () => nx,
      y: () => bx,
      yb: () => ix,
      zb: () => Sx
    });
    const Zx = 32,
      Px = 33.333333333333336,
      Ux = {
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
      bx = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Fx = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      fx = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      zx = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      kx = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      sx = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ax = 14,
      wx = {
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
      Nx = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      lx = 8,
      Ix = 1,
      cx = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      vx = 6,
      dx = 1,
      Yx = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      qx = {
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
      hx = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      nx = {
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
      ox = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Lx = 4,
      Tx = 4,
      Cx = 65535,
      Hx = {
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
      Bx = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ex = 88,
      Xx = 0,
      yx = 24,
      Dx = 48,
      Jx = 80,
      Qx = {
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
      Kx = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Wx = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      tx = {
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
      Ox = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Vx = 65535,
      Mx = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Gx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Sx = 2,
      ux = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ix = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      rx = {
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
      mx = {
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
      Ex = {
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
      jx = 8,
      Rx = {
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
      Ax = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6824: (xx, px, gx) => {
    gx.d(px, {
      A: () => Bx,
      Ab: () => kx,
      Ad: () => Zx.Xb,
      Ae: () => fx,
      B: () => bx,
      Bd: () => Zx.$b,
      Cb: () => Zx.J,
      Cc: () => vx,
      Ec: () => Up,
      Ee: () => Kx,
      F: () => yx,
      Fd: () => Ux,
      Fe: () => vp,
      Gb: () => Sx,
      Hb: () => pp,
      Hc: () => Zx.hb,
      Ic: () => Zx.jb,
      Id: () => cx,
      J: () => lp,
      Jb: () => jx,
      Jc: () => Zx.nb,
      Je: () => Nx,
      Kc: () => Zx.rb,
      Kd: () => kp,
      Lc: () => Zx.vb,
      N: () => Rx,
      Nb: () => Zx.Q,
      Oc: () => Zx.Bb,
      Od: () => Ox,
      P: () => Zx.p,
      Q: () => zx,
      Qc: () => Ip,
      Rb: () => gp,
      Rc: () => ap,
      Rd: () => Mx,
      S: () => Zx.q,
      Sd: () => tx,
      T: () => xp,
      Tb: () => Pp,
      Uc: () => bp,
      Wb: () => Zx.S,
      Wd: () => ux,
      X: () => Zx.r,
      Xb: () => Zx.Z,
      Xc: () => Zx.Cb,
      Z: () => Ex,
      Zb: () => Px.g,
      Zc: () => Zx.Fb,
      _c: () => Zx.Gb,
      ab: () => Zx.x,
      ad: () => Ax,
      bc: () => Lx,
      bd: () => Zx.Kb,
      be: () => Gx,
      c: () => Zp,
      cc: () => Wx,
      d: () => Ix,
      eb: () => Zx.y,
      ec: () => ex,
      ed: () => Zx.Nb,
      ee: () => rx,
      f: () => lx,
      fb: () => Zx.A,
      hc: () => Hx,
      he: () => ix,
      ib: () => sx,
      id: () => Zx.Ob,
      j: () => sp,
      jd: () => Zx.Rb,
      je: () => zp,
      kc: () => Zx.$,
      lb: () => dx,
      md: () => Zx.Sb,
      me: () => cp,
      n: () => Tx,
      nb: () => Zx.B,
      nd: () => Zx.Tb,
      oc: () => Xx,
      oe: () => qx,
      pe: () => mx,
      qc: () => hx,
      qd: () => ax,
      r: () => ox,
      rb: () => Zx.F,
      se: () => Qx,
      u: () => Zx.i,
      uc: () => fp,
      ud: () => Cx,
      ue: () => Jx,
      vb: () => Vx,
      wc: () => Yx,
      xb: () => Fp,
      xd: () => Zx.Ub,
      xe: () => Dx,
      y: () => Np,
      yc: () => wp,
      zc: () => Px.l
    });
    var Zx = gx(6830),
      Px = gx(3846);
    const Ux = Math.round(1e3 / Zx.$b),
      bx = 4,
      Fx = 2;

    function fx() {
      return crypto.getRandomValues(new Uint32Array(Fx))
    }
    const zx = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      kx = 16,
      sx = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      ax = 3,
      wx = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Nx(xx) {
      return (xx.nametagsHidden ? nx.NametagsHidden : 0) | (xx.crouchToggle ? nx.CrouchToggle : 0) | (xx.bhopDisabled ? nx.BhopDisabled : 0) | (xx.disableBobbing ? nx.DisableBobbing : 0) | (xx.hitFreezeOff ? nx.HitFreezeOff : 0) | (xx.hitFreezeFull ? nx.HitFreezeFull : 0) | (null !== xx.ezTowering ? nx.EzTowering : 0) | ("jump" === xx.ezTowering ? nx.EzTowerJump : 0) | (xx.ezBridging ? nx.EzBridging : 0) | (xx.showChunkBorders ? nx.ShowChunkBorders : 0) | (xx.touchWalk ? nx.TouchWalk : 0) | (xx.edgeGuard ? nx.EdgeGuard : 0) | (xx.edgeGuardLong ? nx.EdgeGuardLong : 0)
    }
    const lx = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Ix = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      cx = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      vx = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      dx = 5,
      Yx = 4294967295;

    function qx(xx) {
      const px = {
        off: 0,
        lit: wx.CellLight,
        all: wx.CellLight | wx.CellLightUnlit
      } [xx.cellLight];
      return (xx.showFog ? wx.ShowFog : 0) | (xx.lighting ? wx.Lighting : 0) | (xx.chunkFade ? wx.ChunkFade : 0) | px
    }
    const hx = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      nx = {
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
      ox = {
        Release: 1,
        KeepTouches: 2
      },
      Lx = {
        Point: 1,
        Stamped: 2
      },
      Tx = {
        Add: 1,
        Clear: 2
      },
      Cx = 1,
      Hx = 8,
      Bx = 16777215,
      ex = 4,
      Xx = {
        Resume: 1
      },
      yx = {
        Held: 1
      };

    function Dx(xx, px) {
      return (xx | px << 8) >>> 0
    }

    function Jx(xx) {
      return 255 & xx
    }

    function Qx(xx) {
      return xx >>> 8
    }

    function Kx(xx) {
      return xx + 3 & -4
    }
    const Wx = 16777216,
      tx = 20;
    const Ox = 8,
      Vx = 8,
      Mx = 16777216,
      Gx = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Sx = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      ux = 16,
      ix = {
        Lost: 0,
        Gone: 1
      },
      rx = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function mx(xx) {
      return xx === rx.WorldgenSeed || xx === rx.Generate
    }
    const Ex = 4,
      jx = 99,
      Rx = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      Ax = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      xp = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      pp = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      gp = 12,
      Zp = 16,
      Pp = 4,
      Up = 12,
      bp = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Fp = 4,
      fp = 8,
      zp = 8,
      kp = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      sp = {
        Crit: 1,
        HitSelf: 2
      },
      ap = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      wp = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Np = 12,
      lp = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Ip = 67108864;

    function cp(xx) {
      for (const [px, gx] of Object.entries(Zx.p))
        if (gx === xx) return px;
      return `Unknown${xx}`
    }

    function vp(xx) {
      return {
        status: xx[Zx.F.Status],
        lastError: xx[Zx.F.LastError],
        lastErrorDetail: xx[Zx.F.LastErrorDetail],
        errorCount: xx[Zx.F.ErrorCount],
        frameIndex: xx[Zx.F.FrameIndex],
        tickIndex: xx[Zx.F.TickIndex],
        renderPending: xx[Zx.F.RenderPending],
        firstView: xx[Zx.F.FirstView],
        chunksCancelled: xx[Zx.F.ChunksCancelled]
      }
    }
  },
  6816: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      c: () => Ux,
      g: () => Px
    });
    var Zx = gx(6824);

    function Px(xx) {
      return "none" !== xx
    }

    function Ux(xx, px) {
      if (!xx) return "none";
      switch (px) {
        case Zx.fb.Drawn:
          return "drawn";
        case Zx.fb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function bx(xx) {
      return "drawn" === xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);