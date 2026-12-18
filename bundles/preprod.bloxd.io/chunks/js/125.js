export const id = 125;
export const ids = [125, 126];
export const modules = {
  7850: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => je,
      Bb: () => Ie,
      D: () => Ye,
      F: () => te,
      Fb: () => Ce,
      H: () => Me,
      Ib: () => Ge,
      Jb: () => we,
      K: () => ye,
      Kb: () => oe,
      Lb: () => Ee,
      M: () => Se,
      Ob: () => He,
      Pb: () => Xe,
      Q: () => eP,
      Tb: () => Je,
      U: () => Re,
      Ub: () => De,
      Wb: () => Te,
      X: () => Le,
      Y: () => xe,
      Z: () => Qe,
      _b: () => fe,
      ac: () => ge,
      b: () => Ve,
      bb: () => le,
      cb: () => Ze,
      e: () => de,
      ec: () => re,
      fb: () => se,
      gb: () => ue,
      h: () => ae,
      hc: () => Be,
      j: () => Fe,
      k: () => ce,
      kb: () => he,
      kc: () => We,
      n: () => me,
      ob: () => ve,
      oc: () => ke,
      pb: () => Ae,
      pc: () => ie,
      r: () => ze,
      rc: () => qe,
      sc: () => be,
      tb: () => ne,
      ub: () => pe,
      v: () => Oe,
      x: () => Ke,
      xb: () => Ue
    });
    const Me = 32,
      qe = 33.333333333333336,
      ye = {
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
      Ye = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      te = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      le = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      se = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Qe = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      xe = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Re = 14,
      Le = {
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
      me = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      he = 8,
      ue = 1,
      He = {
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
      Xe = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      de = 6,
      Ve = 1,
      Fe = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Se = {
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
      Ze = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      je = {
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
      Ke = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ze = 4,
      We = 4,
      ke = 65535,
      De = {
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
      Je = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      ve = 88,
      pe = 0,
      Ae = 24,
      ne = 48,
      Ue = 80,
      we = {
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
      Ee = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Te = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      oe = {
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
      ge = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ge = 65535,
      re = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Be = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Ce = 2,
      fe = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ie = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ie = {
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
      Oe = {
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
      ce = {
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
      ae = 8,
      be = {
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
      eP = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7847: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      $c: () => Me.Jb,
      $d: () => re,
      Ad: () => Me.oc,
      C: () => pe,
      Cb: () => Be,
      Cd: () => Me.rc,
      Ce: () => Ae,
      Dc: () => qe.i,
      Dd: () => ye,
      De: () => le,
      Ec: () => Xe,
      F: () => uP,
      Fd: () => He,
      Gb: () => PP,
      Ge: () => we,
      Hc: () => yP,
      Ib: () => ce,
      Ic: () => Me.ob,
      Id: () => QP,
      J: () => ae,
      Je: () => dP,
      K: () => Me.k,
      Kc: () => Me.pb,
      Kd: () => oe,
      Lc: () => Me.tb,
      Mb: () => Me.U,
      Me: () => me,
      N: () => se,
      Nb: () => NP,
      Oc: () => Me.ub,
      Od: () => Ge,
      Pc: () => Me.xb,
      R: () => Me.n,
      Rb: () => qP,
      Rd: () => Te,
      T: () => eP,
      Tb: () => Me.X,
      Tc: () => Me.Ib,
      U: () => Me.r,
      Uc: () => HP,
      V: () => Oe,
      Vd: () => Ce,
      Wc: () => LP,
      Xb: () => RP,
      Yc: () => YP,
      Z: () => Me.B,
      _: () => Me.D,
      _b: () => Me.bb,
      ab: () => Me.F,
      bb: () => xe,
      bd: () => Me.Kb,
      c: () => MP,
      cc: () => qe.d,
      ce: () => Ie,
      dc: () => Ke,
      dd: () => Me.Lb,
      ed: () => be,
      f: () => ue,
      fb: () => de,
      fc: () => Ee,
      fd: () => Me.Tb,
      ge: () => fe,
      h: () => he,
      hb: () => Me.H,
      hc: () => Je,
      i: () => xP,
      id: () => Me.Ub,
      jc: () => ke,
      jd: () => Me.Wb,
      kb: () => Me.K,
      ke: () => sP,
      m: () => ze,
      md: () => Me.ac,
      nc: () => Me.cb,
      ob: () => ge,
      oe: () => XP,
      p: () => je,
      pd: () => Me.ec,
      qc: () => ve,
      qd: () => Me.hc,
      r: () => Me.h,
      rb: () => tP,
      sc: () => Se,
      se: () => Fe,
      u: () => hP,
      uc: () => lP,
      ud: () => Re,
      ue: () => ie,
      vb: () => Qe,
      ve: () => Ue,
      w: () => De,
      wc: () => Ve,
      y: () => Ye,
      yd: () => We,
      ye: () => ne,
      zb: () => Me.M,
      zc: () => mP,
      zd: () => Me.kc
    });
    var Me = Ne(7850),
      qe = Ne(4223);
    const ye = Math.round(1e3 / Me.rc),
      Ye = 4,
      te = 2;

    function le() {
      return crypto.getRandomValues(new Uint32Array(te))
    }
    const se = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Qe = 16,
      xe = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Re = 3,
      Le = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function me(ee) {
      return (ee.nametagsHidden ? Ze.NametagsHidden : 0) | (ee.crouchToggle ? Ze.CrouchToggle : 0) | (ee.bhopDisabled ? Ze.BhopDisabled : 0) | (ee.disableBobbing ? Ze.DisableBobbing : 0) | (ee.ezTowering ? Ze.EzTowering | Ze.EzTowerJump : 0) | (ee.ezBridging ? Ze.EzBridging : 0) | (ee.showChunkBorders ? Ze.ShowChunkBorders : 0) | (ee.touchWalk ? Ze.TouchWalk : 0) | (ee.edgeGuard ? Ze.EdgeGuard : 0) | (ee.plainOthers ? Ze.PlainOthers : 0)
    }
    const he = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      ue = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      He = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Xe = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      de = 5,
      Ve = 4294967295;

    function Fe(ee) {
      const Pe = {
        off: 0,
        lit: Le.CellLight,
        all: Le.CellLight | Le.CellLightUnlit
      } [ee.cellLight];
      return (ee.showFog ? Le.ShowFog : 0) | (ee.lighting ? Le.Lighting : 0) | (ee.chunkFade ? Le.ChunkFade : 0) | Pe
    }
    const Se = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Ze = {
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
      je = {
        Release: 1,
        KeepTouches: 2
      },
      Ke = {
        Point: 1,
        Stamped: 2
      },
      ze = {
        Add: 1,
        Clear: 2
      },
      We = 1,
      ke = 8,
      De = 16777215,
      Je = 4,
      ve = {
        Resume: 1
      },
      pe = {
        Held: 1
      };

    function Ae(ee, Pe) {
      return (ee | Pe << 8) >>> 0
    }

    function ne(ee) {
      return 255 & ee
    }

    function Ue(ee) {
      return ee >>> 8
    }

    function we(ee) {
      return ee + 3 & -4
    }
    const Ee = 16777216,
      Te = 20;
    const oe = 8,
      ge = 8,
      Ge = 16777216,
      re = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Be = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ce = 16,
      fe = {
        Lost: 0,
        Gone: 1
      },
      Ie = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ie(ee) {
      return ee === Ie.WorldgenSeed || ee === Ie.Generate
    }
    const Oe = 4,
      ce = 99,
      ae = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      be = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      eP = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      PP = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      NP = 12,
      MP = 16,
      qP = 4,
      yP = 12,
      YP = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      tP = 4,
      lP = 8,
      sP = 8,
      QP = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      xP = {
        Crit: 1,
        HitSelf: 2
      },
      RP = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      LP = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      mP = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      hP = 12,
      uP = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      HP = 67108864;

    function XP(ee) {
      for (const [Pe, Ne] of Object.entries(Me.k))
        if (Ne === ee) return Pe;
      return `Unknown${ee}`
    }

    function dP(ee) {
      return {
        status: ee[Me.K.Status],
        lastError: ee[Me.K.LastError],
        lastErrorDetail: ee[Me.K.LastErrorDetail],
        errorCount: ee[Me.K.ErrorCount],
        frameIndex: ee[Me.K.FrameIndex],
        tickIndex: ee[Me.K.TickIndex],
        renderPending: ee[Me.K.RenderPending],
        firstView: ee[Me.K.FirstView],
        chunksCancelled: ee[Me.K.ChunksCancelled]
      }
    }
  },
  7841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye,
      i: () => qe
    });
    var Me = Ne(7847);

    function qe(ee) {
      return "none" !== ee
    }

    function ye(ee, Pe) {
      if (!ee) return "none";
      switch (Pe) {
        case Me.ab.Drawn:
          return "drawn";
        case Me.ab.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Ye(ee) {
      return "drawn" === ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);