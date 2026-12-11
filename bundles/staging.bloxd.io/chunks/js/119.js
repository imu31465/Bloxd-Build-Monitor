export const id = 119;
export const ids = [119, 120];
export const modules = {
  7158: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      $: () => fx,
      $b: () => nx,
      A: () => ox,
      Bb: () => Jx,
      Db: () => lx,
      E: () => Kx,
      Eb: () => kx,
      Fb: () => yx,
      Hb: () => Sx,
      I: () => vx,
      L: () => Rx,
      Lb: () => dx,
      Mb: () => Fx,
      N: () => xE,
      Nb: () => Dx,
      R: () => hx,
      Rb: () => Ux,
      S: () => Px,
      T: () => px,
      Tb: () => Ox,
      Wb: () => Mx,
      X: () => Tx,
      Xb: () => ex,
      _b: () => mx,
      bc: () => wx,
      c: () => ux,
      d: () => Gx,
      db: () => tx,
      dc: () => ix,
      ec: () => rx,
      fb: () => cx,
      g: () => Cx,
      gb: () => Yx,
      hb: () => jx,
      ic: () => sx,
      j: () => ax,
      lb: () => Xx,
      m: () => Nx,
      mb: () => gx,
      o: () => Zx,
      ob: () => Vx,
      q: () => Qx,
      qb: () => qx,
      s: () => zx,
      u: () => bx,
      ub: () => Ix,
      vb: () => Wx,
      w: () => Ax,
      x: () => Bx,
      yb: () => Lx
    });
    const Kx = 32,
      rx = 33.333333333333336,
      vx = {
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
      Bx = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ox = {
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
      cx = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Tx = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      px = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      hx = 14,
      Px = {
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
      Zx = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      jx = 8,
      Yx = 1,
      Sx = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      dx = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Gx = 6,
      ux = 1,
      ax = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Rx = {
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
      tx = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Ax = {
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
      bx = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Qx = 4,
      nx = 4,
      wx = 65535,
      Dx = {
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
      Fx = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Xx = 88,
      qx = 0,
      gx = 24,
      Vx = 48,
      Ix = 80,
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
      yx = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ux = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      kx = {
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
      Mx = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Jx = 65535,
      ex = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      mx = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Lx = 2,
      Ox = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Wx = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ix = {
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
      zx = {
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
      Nx = {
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
      Cx = 8,
      sx = {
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
      xE = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7155: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      Ab: () => Tx,
      B: () => Bx,
      Bb: () => Kx.L,
      Bd: () => hx,
      Be: () => Ix,
      Cd: () => nx,
      Db: () => mx,
      Dc: () => Kx.lb,
      E: () => qx,
      Ee: () => Vx,
      Fd: () => Kx.$b,
      G: () => jE,
      Gb: () => EE,
      Ge: () => gx,
      Hc: () => Kx.mb,
      He: () => fx,
      I: () => Cx,
      Ib: () => Nx,
      Ic: () => Kx.ob,
      Ie: () => lx,
      J: () => Kx.m,
      Jd: () => Kx.bc,
      Kb: () => Kx.R,
      Kc: () => Kx.qb,
      Ld: () => Kx.ec,
      Md: () => vx,
      Me: () => dE,
      N: () => cx,
      Nb: () => HE,
      Nc: () => Kx.ub,
      Nd: () => Sx,
      Ne: () => Zx,
      Qb: () => rE,
      R: () => Kx.o,
      Rc: () => Kx.Bb,
      Rd: () => TE,
      Tc: () => YE,
      Ub: () => Kx.S,
      Ud: () => kx,
      V: () => xE,
      Vb: () => Kx.$,
      Wb: () => rx.f,
      Wd: () => Jx,
      Xc: () => hE,
      Y: () => Kx.q,
      Yc: () => BE,
      Z: () => zx,
      Zb: () => bx,
      Zc: () => Kx.Db,
      Zd: () => Ux,
      _b: () => yx,
      ad: () => Kx.Eb,
      b: () => KE,
      bb: () => Kx.w,
      be: () => Lx,
      cb: () => Kx.x,
      cc: () => Fx,
      d: () => Yx,
      dd: () => Kx.Fb,
      ec: () => wx,
      gb: () => Kx.A,
      gd: () => sx,
      h: () => jx,
      he: () => ex,
      ib: () => px,
      ic: () => Kx.db,
      j: () => pE,
      jd: () => Kx.Mb,
      je: () => Wx,
      kc: () => Xx,
      lb: () => Gx,
      m: () => Qx,
      mc: () => Rx,
      md: () => Kx.Nb,
      me: () => Ox,
      nb: () => Kx.E,
      ne: () => cE,
      pc: () => fE,
      q: () => Ax,
      qb: () => Kx.I,
      qc: () => ux,
      qd: () => Kx.Rb,
      re: () => SE,
      s: () => Kx.g,
      sd: () => Kx.Wb,
      tc: () => PE,
      td: () => Kx.Xb,
      u: () => ZE,
      ub: () => Mx,
      ue: () => ax,
      vc: () => rx.k,
      wb: () => oE,
      wc: () => dx,
      xd: () => Kx._b,
      xe: () => ix,
      y: () => Dx,
      zc: () => vE
    });
    var Kx = Hx(7158),
      rx = Hx(3998);
    const vx = Math.round(1e3 / Kx.ec),
      Bx = 4,
      ox = 2;

    function fx() {
      return crypto.getRandomValues(new Uint32Array(ox))
    }
    const cx = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Tx = 16,
      px = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      hx = 3,
      Px = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Zx(xx) {
      return (xx.nametagsHidden ? tx.NametagsHidden : 0) | (xx.crouchToggle ? tx.CrouchToggle : 0) | (xx.bhopDisabled ? tx.BhopDisabled : 0) | (xx.disableBobbing ? tx.DisableBobbing : 0) | (null !== xx.ezTowering ? tx.EzTowering : 0) | ("jump" === xx.ezTowering ? tx.EzTowerJump : 0) | (xx.ezBridging ? tx.EzBridging : 0) | (xx.showChunkBorders ? tx.ShowChunkBorders : 0) | (xx.touchWalk ? tx.TouchWalk : 0) | (xx.edgeGuard ? tx.EdgeGuard : 0) | (xx.edgeGuardLong ? tx.EdgeGuardLong : 0) | (xx.plainOthers ? tx.PlainOthers : 0)
    }
    const jx = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Yx = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Sx = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      dx = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Gx = 5,
      ux = 4294967295;

    function ax(xx) {
      const Ex = {
        off: 0,
        lit: Px.CellLight,
        all: Px.CellLight | Px.CellLightUnlit
      } [xx.cellLight];
      return (xx.showFog ? Px.ShowFog : 0) | (xx.lighting ? Px.Lighting : 0) | (xx.chunkFade ? Px.ChunkFade : 0) | Ex
    }
    const Rx = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      tx = {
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
        PlainOthers: 2048,
        All: 4095
      },
      Ax = {
        Release: 1,
        KeepTouches: 2
      },
      bx = {
        Point: 1,
        Stamped: 2
      },
      Qx = {
        Add: 1,
        Clear: 2
      },
      nx = 1,
      wx = 8,
      Dx = 16777215,
      Fx = 4,
      Xx = {
        Resume: 1
      },
      qx = {
        Held: 1
      };

    function gx(xx, Ex) {
      return (xx | Ex << 8) >>> 0
    }

    function Vx(xx) {
      return 255 & xx
    }

    function Ix(xx) {
      return xx >>> 8
    }

    function lx(xx) {
      return xx + 3 & -4
    }
    const yx = 16777216,
      Ux = 20;
    const kx = 8,
      Mx = 8,
      Jx = 16777216,
      ex = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      mx = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Lx = 16,
      Ox = {
        Lost: 0,
        Gone: 1
      },
      Wx = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ix(xx) {
      return xx === Wx.WorldgenSeed || xx === Wx.Generate
    }
    const zx = 4,
      Nx = 99,
      Cx = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      sx = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      xE = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      EE = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      HE = 12,
      KE = 16,
      rE = 4,
      vE = 12,
      BE = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      oE = 4,
      fE = 8,
      cE = 8,
      TE = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      pE = {
        Crit: 1,
        HitSelf: 2
      },
      hE = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      PE = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      ZE = 12,
      jE = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      YE = 67108864;

    function SE(xx) {
      for (const [Ex, Hx] of Object.entries(Kx.m))
        if (Hx === xx) return Ex;
      return `Unknown${xx}`
    }

    function dE(xx) {
      return {
        status: xx[Kx.I.Status],
        lastError: xx[Kx.I.LastError],
        lastErrorDetail: xx[Kx.I.LastErrorDetail],
        errorCount: xx[Kx.I.ErrorCount],
        frameIndex: xx[Kx.I.FrameIndex],
        tickIndex: xx[Kx.I.TickIndex],
        renderPending: xx[Kx.I.RenderPending],
        firstView: xx[Kx.I.FirstView],
        chunksCancelled: xx[Kx.I.ChunksCancelled]
      }
    }
  },
  7146: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      f: () => vx,
      j: () => rx
    });
    var Kx = Hx(7155);

    function rx(xx) {
      return "none" !== xx
    }

    function vx(xx, Ex) {
      if (!xx) return "none";
      switch (Ex) {
        case Kx.gb.Drawn:
          return "drawn";
        case Kx.gb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Bx(xx) {
      return "drawn" === xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);