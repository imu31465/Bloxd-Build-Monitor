export const id = 112;
export const ids = [112];
export const modules = {
  5949: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Be,
      Bb: () => ye,
      D: () => Ee,
      Eb: () => Re,
      G: () => re,
      Ib: () => oe,
      K: () => te,
      L: () => ke,
      Lb: () => ae,
      M: () => ie,
      Ob: () => Le,
      Q: () => Ke,
      Rb: () => qe,
      U: () => Ue,
      Ub: () => We,
      V: () => Fe,
      X: () => Ie,
      Xb: () => Te,
      Y: () => ge,
      Yb: () => xe,
      Zb: () => ne,
      ab: () => Oe,
      bc: () => Ae,
      c: () => Ze,
      cb: () => me,
      ec: () => pe,
      fb: () => we,
      g: () => ue,
      hc: () => fe,
      ib: () => Xe,
      j: () => se,
      jb: () => le,
      k: () => Se,
      kb: () => Je,
      kc: () => he,
      lb: () => Ge,
      m: () => je,
      n: () => de,
      o: () => ve,
      pb: () => ze,
      r: () => ce,
      rb: () => He,
      tb: () => Ye,
      u: () => be,
      v: () => De,
      xb: () => Ve,
      y: () => Ne,
      yb: () => Ce,
      z: () => Qe
    });
    const Be = 32,
      fe = 33.333333333333336,
      Ee = {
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
      Ne = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Qe = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Fe = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      ge = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Ue = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Ke = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      ke = 14,
      ie = {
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
      de = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      me = 8,
      Oe = 1,
      Re = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ue = 6,
      Ze = 1,
      Se = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      re = {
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
      Ie = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      De = {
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
      be = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ve = 4,
      ne = 4,
      Ae = 65535,
      ae = {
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
      oe = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      we = 88,
      Je = 0,
      Xe = 24,
      le = 48,
      Ge = 80,
      Ve = {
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
      ye = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Le = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Ce = {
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
      We = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ye = 65535,
      Te = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      xe = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      He = 2,
      qe = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      ze = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      pe = {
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
      ce = {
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
      je = {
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
      se = 8,
      he = {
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
      te = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5944: (ee, Me, Pe) => {
    Pe.d(Me, {
      $b: () => FM,
      $d: () => re,
      Ac: () => OM,
      B: () => Be.m,
      Bb: () => fM,
      Cb: () => Be.M,
      Cd: () => Ce,
      Dc: () => kM,
      Eb: () => Be.V,
      F: () => ge,
      Fb: () => fe.f,
      Gc: () => NM,
      Gd: () => qe,
      Hc: () => Be.xb,
      I: () => Be.n,
      Ib: () => ve,
      Ic: () => Be.yb,
      J: () => eM,
      Jc: () => Be.Bb,
      Ld: () => xe,
      M: () => Be.o,
      Mb: () => Le,
      Mc: () => te,
      N: () => je,
      Nb: () => we,
      Ob: () => ae,
      Oc: () => Be.Ib,
      Pd: () => pe,
      Q: () => Be.v,
      Rc: () => Be.Lb,
      Rd: () => ze,
      Sb: () => Be.X,
      Tb: () => Je,
      U: () => Be.y,
      Uc: () => Be.Ob,
      Ud: () => gM,
      V: () => Be.z,
      Xb: () => Ie,
      Xd: () => RM,
      Y: () => Ke,
      Yc: () => Be.Ub,
      _c: () => Be.Xb,
      ab: () => Ze,
      ad: () => Be.Yb,
      ae: () => ce,
      b: () => BM,
      bc: () => Se,
      cb: () => Be.B,
      d: () => Oe,
      dc: () => iM,
      dd: () => ke,
      eb: () => Be.D,
      ee: () => Ve,
      f: () => me,
      fc: () => fe.j,
      fd: () => Ae,
      gb: () => Ye,
      gd: () => Be.Zb,
      ge: () => Ge,
      i: () => KM,
      ib: () => QM,
      ic: () => ue,
      ie: () => le,
      jb: () => Ue,
      jd: () => Be.bc,
      je: () => Fe,
      k: () => ne,
      lc: () => EM,
      mb: () => Be.G,
      mc: () => Be.fb,
      nd: () => Be.hc,
      ne: () => ye,
      o: () => be,
      ob: () => He,
      p: () => Be.j,
      pc: () => Be.ib,
      qd: () => Ee,
      r: () => dM,
      rb: () => MM,
      rd: () => Re,
      re: () => uM,
      s: () => oe,
      sc: () => Be.jb,
      td: () => UM,
      te: () => de,
      u: () => Ne,
      ub: () => se,
      ud: () => We,
      vb: () => Be.L,
      vc: () => Be.kb,
      w: () => Xe,
      wc: () => Be.lb,
      x: () => mM,
      xc: () => Be.tb,
      yd: () => Te,
      z: () => he,
      zb: () => PM
    });
    var Be = Pe(5949),
      fe = Pe(3501);
    const Ee = Math.round(1e3 / Be.hc),
      Ne = 4,
      Qe = 2;

    function Fe() {
      return crypto.getRandomValues(new Uint32Array(Qe))
    }
    const ge = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Ue = 16,
      Ke = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      ke = 3,
      ie = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function de(ee) {
      return (ee.nametagsHidden ? De.NametagsHidden : 0) | (ee.crouchToggle ? De.CrouchToggle : 0) | (ee.bhopDisabled ? De.BhopDisabled : 0) | (ee.disableBobbing ? De.DisableBobbing : 0) | (ee.hitFreezeOff ? De.HitFreezeOff : 0) | (ee.hitFreezeFull ? De.HitFreezeFull : 0) | (null !== ee.ezTowering ? De.EzTowering : 0) | ("jump" === ee.ezTowering ? De.EzTowerJump : 0) | (ee.ezBridging ? De.EzBridging : 0) | (ee.showChunkBorders ? De.ShowChunkBorders : 0) | (ee.touchWalk ? De.TouchWalk : 0) | (ee.edgeGuard ? De.EdgeGuard : 0) | (ee.edgeGuardLong ? De.EdgeGuardLong : 0)
    }
    const me = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Oe = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Re = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      ue = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Ze = 5,
      Se = 4294967295;

    function re(ee) {
      const Me = {
        off: 0,
        lit: ie.CellLight,
        all: ie.CellLight | ie.CellLightUnlit
      } [ee.cellLight];
      return (ee.showFog ? ie.ShowFog : 0) | (ee.lighting ? ie.Lighting : 0) | (ee.chunkFade ? ie.ChunkFade : 0) | Me
    }
    const Ie = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      De = {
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
      be = {
        Release: 1,
        KeepTouches: 2
      },
      ve = {
        Point: 1,
        Stamped: 2
      },
      ne = {
        Add: 1,
        Clear: 2
      },
      Ae = 1,
      ae = 8,
      oe = 16777215,
      we = 4,
      Je = {
        Resume: 1
      },
      Xe = {
        Held: 1
      };

    function le(ee, Me) {
      return (ee | Me << 8) >>> 0
    }

    function Ge(ee) {
      return 255 & ee
    }

    function Ve(ee) {
      return ee >>> 8
    }

    function ye(ee) {
      return ee + 3 & -4
    }
    const Le = 16777216,
      Ce = 20;
    const We = 8,
      Ye = 8,
      Te = 16777216,
      xe = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      He = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      qe = 16,
      ze = {
        Lost: 0,
        Gone: 1
      },
      pe = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ce(ee) {
      return ee === pe.WorldgenSeed || ee === pe.Generate
    }
    const je = 4,
      se = 99,
      he = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      te = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      eM = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      MM = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      PM = 12,
      BM = 16,
      fM = 4,
      EM = 12,
      NM = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      QM = 4,
      FM = 8,
      gM = 8,
      UM = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      KM = {
        Crit: 1,
        HitSelf: 2
      },
      kM = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      iM = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      dM = 12,
      mM = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      OM = 67108864;

    function RM(ee) {
      for (const [Me, Pe] of Object.entries(Be.m))
        if (Pe === ee) return Me;
      return `Unknown${ee}`
    }

    function uM(ee) {
      return {
        status: ee[Be.D.Status],
        lastError: ee[Be.D.LastError],
        lastErrorDetail: ee[Be.D.LastErrorDetail],
        errorCount: ee[Be.D.ErrorCount],
        frameIndex: ee[Be.D.FrameIndex],
        tickIndex: ee[Be.D.TickIndex],
        renderPending: ee[Be.D.RenderPending],
        firstView: ee[Be.D.FirstView],
        chunksCancelled: ee[Be.D.ChunksCancelled]
      }
    }
  },
  5936: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Ee,
      d: () => fe
    });
    var Be = Pe(5944);

    function fe(ee) {
      return "none" !== ee
    }

    function Ee(ee, Me) {
      if (!ee) return "none";
      switch (Me) {
        case Be.V.Drawn:
          return "drawn";
        case Be.V.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Ne(ee) {
      return "drawn" === ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);