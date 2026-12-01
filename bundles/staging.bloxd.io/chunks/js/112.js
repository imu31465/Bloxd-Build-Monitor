export const id = 112;
export const ids = [112];
export const modules = {
  6082: (rr, Lr, tr) => {
    tr.d(Lr, {
      Ab: () => hr,
      B: () => Cr,
      Bb: () => Xr,
      Cb: () => Ar,
      E: () => br,
      Eb: () => Jr,
      F: () => pr,
      Fb: () => or,
      J: () => Kr,
      Jb: () => Wr,
      Lb: () => Zr,
      M: () => jr,
      Nb: () => Yr,
      Ob: () => Er,
      P: () => Ur,
      Pb: () => Pr,
      Q: () => yr,
      R: () => qr,
      Rb: () => Mr,
      Tb: () => Or,
      U: () => Nr,
      Vb: () => dr,
      Y: () => Rr,
      Yb: () => Ir,
      _b: () => ur,
      ab: () => kr,
      b: () => wr,
      bb: () => gr,
      bc: () => Hr,
      db: () => Sr,
      dc: () => mr,
      e: () => vr,
      ec: () => sr,
      f: () => Vr,
      hb: () => er,
      ic: () => zr,
      j: () => xr,
      lb: () => ar,
      m: () => Qr,
      p: () => Br,
      pb: () => Fr,
      q: () => fr,
      rb: () => nr,
      tb: () => Dr,
      u: () => Gr,
      ub: () => ir,
      v: () => lr,
      wb: () => Tr,
      z: () => cr
    });
    const pr = 32,
      sr = 33.333333333333336,
      Kr = {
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
      Cr = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      br = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kr = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Sr = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Rr = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Nr = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      yr = 14,
      qr = {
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
      Br = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ar = 8,
      er = 1,
      Zr = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      vr = 6,
      wr = 1,
      xr = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      jr = {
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
      gr = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      cr = {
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
      lr = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      fr = 4,
      ur = 4,
      Hr = 65535,
      Er = {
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
      Yr = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Fr = 88,
      ir = 0,
      nr = 24,
      Dr = 48,
      Tr = 80,
      Jr = {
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
      Wr = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Pr = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      or = {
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
      Or = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Ar = 65535,
      dr = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ir = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Xr = 2,
      Mr = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      hr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      mr = {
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
      Gr = {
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
      Qr = {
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
      Vr = 8,
      zr = {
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
      Ur = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6077: (rr, Lr, tr) => {
    tr.d(Lr, {
      $b: () => pr.ab,
      B: () => Yr,
      Bb: () => bL,
      Bd: () => Hr,
      Cb: () => Rr,
      Cc: () => sr.g,
      Cd: () => pr._b,
      D: () => Cr,
      Dd: () => pr.bc,
      Fd: () => pr.ec,
      Gb: () => pr.M,
      Gc: () => vr,
      H: () => nr,
      Ic: () => KL,
      Jc: () => pr.pb,
      Jd: () => Kr,
      Kb: () => Xr,
      Kc: () => pr.rb,
      L: () => aL,
      Lc: () => pr.tb,
      Ld: () => Zr,
      Nb: () => LL,
      Nc: () => pr.ub,
      O: () => zr,
      Od: () => RL,
      R: () => pr.m,
      Rb: () => Vr,
      Rc: () => pr.wb,
      Sb: () => pr.Q,
      Sc: () => pr.Cb,
      Sd: () => Or,
      U: () => Sr,
      Ud: () => dr,
      Vb: () => tL,
      Vc: () => eL,
      Wb: () => sL,
      Wc: () => yL,
      X: () => pr.p,
      Xd: () => or,
      Y: () => rL,
      Yb: () => pr.R,
      _: () => pr.q,
      _c: () => CL,
      _d: () => Mr,
      ac: () => sr.e,
      ad: () => pr.Eb,
      cb: () => Qr,
      ce: () => Ir,
      d: () => pL,
      de: () => mr,
      ec: () => fr,
      ed: () => pr.Fb,
      ee: () => hr,
      fd: () => pr.Jb,
      fe: () => SL,
      gb: () => pr.z,
      gc: () => Pr,
      ge: () => ZL,
      h: () => er,
      hb: () => pr.B,
      id: () => Ur,
      j: () => ar,
      je: () => jr,
      kc: () => Fr,
      kd: () => pr.Nb,
      l: () => NL,
      lb: () => pr.E,
      lc: () => Er,
      mb: () => Nr,
      nc: () => pr.bb,
      nd: () => pr.Ob,
      ne: () => Gr,
      o: () => ur,
      oc: () => ir,
      oe: () => Jr,
      pb: () => wr,
      pe: () => Tr,
      q: () => lr,
      qd: () => pr.Pb,
      rd: () => pr.Tb,
      sb: () => pr.F,
      sc: () => gr,
      sd: () => pr.Vb,
      se: () => Dr,
      t: () => pr.f,
      uc: () => kL,
      ue: () => kr,
      vc: () => xr,
      ve: () => Wr,
      wb: () => pr.J,
      wd: () => pr.Yb,
      we: () => vL,
      x: () => BL,
      xb: () => Ar,
      yd: () => yr,
      ye: () => Br,
      zc: () => qL
    });
    var pr = tr(6082),
      sr = tr(3609);
    const Kr = Math.round(1e3 / pr.ec),
      Cr = 4,
      br = 2;

    function kr() {
      return crypto.getRandomValues(new Uint32Array(br))
    }
    const Sr = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Rr = 16,
      Nr = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      yr = 3,
      qr = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Br(rr) {
      return (rr.nametagsHidden ? cr.NametagsHidden : 0) | (rr.crouchToggle ? cr.CrouchToggle : 0) | (rr.bhopDisabled ? cr.BhopDisabled : 0) | (rr.disableBobbing ? cr.DisableBobbing : 0) | (rr.hitFreezeOff ? cr.HitFreezeOff : 0) | (rr.hitFreezeFull ? cr.HitFreezeFull : 0) | (null !== rr.ezTowering ? cr.EzTowering : 0) | ("jump" === rr.ezTowering ? cr.EzTowerJump : 0) | (rr.ezBridging ? cr.EzBridging : 0) | (rr.showChunkBorders ? cr.ShowChunkBorders : 0) | (rr.touchWalk ? cr.TouchWalk : 0) | (rr.edgeGuard ? cr.EdgeGuard : 0) | (rr.edgeGuardLong ? cr.EdgeGuardLong : 0)
    }
    const ar = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      er = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Zr = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      vr = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      wr = 5,
      xr = 4294967295;

    function jr(rr) {
      const Lr = {
        off: 0,
        lit: qr.CellLight,
        all: qr.CellLight | qr.CellLightUnlit
      } [rr.cellLight];
      return (rr.showFog ? qr.ShowFog : 0) | (rr.lighting ? qr.Lighting : 0) | (rr.chunkFade ? qr.ChunkFade : 0) | Lr
    }
    const gr = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      cr = {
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
      lr = {
        Release: 1,
        KeepTouches: 2
      },
      fr = {
        Point: 1,
        Stamped: 2
      },
      ur = {
        Add: 1,
        Clear: 2
      },
      Hr = 1,
      Er = 8,
      Yr = 16777215,
      Fr = 4,
      ir = {
        Resume: 1
      },
      nr = {
        Held: 1
      };

    function Dr(rr, Lr) {
      return (rr | Lr << 8) >>> 0
    }

    function Tr(rr) {
      return 255 & rr
    }

    function Jr(rr) {
      return rr >>> 8
    }

    function Wr(rr) {
      return rr + 3 & -4
    }
    const Pr = 16777216,
      or = 20;
    const Or = 8,
      Ar = 8,
      dr = 16777216,
      Ir = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Xr = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Mr = 16,
      hr = {
        Lost: 0,
        Gone: 1
      },
      mr = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Gr(rr) {
      return rr === mr.WorldgenSeed || rr === mr.Generate
    }
    const Qr = 4,
      Vr = 99,
      zr = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      Ur = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      rL = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      LL = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      tL = 12,
      pL = 16,
      sL = 4,
      KL = 12,
      CL = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      bL = 4,
      kL = 8,
      SL = 8,
      RL = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      NL = {
        Crit: 1,
        HitSelf: 2
      },
      yL = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      qL = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      BL = 12,
      aL = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      eL = 67108864;

    function ZL(rr) {
      for (const [Lr, tr] of Object.entries(pr.m))
        if (tr === rr) return Lr;
      return `Unknown${rr}`
    }

    function vL(rr) {
      return {
        status: rr[pr.J.Status],
        lastError: rr[pr.J.LastError],
        lastErrorDetail: rr[pr.J.LastErrorDetail],
        errorCount: rr[pr.J.ErrorCount],
        frameIndex: rr[pr.J.FrameIndex],
        tickIndex: rr[pr.J.TickIndex],
        renderPending: rr[pr.J.RenderPending],
        firstView: rr[pr.J.FirstView],
        chunksCancelled: rr[pr.J.ChunksCancelled]
      }
    }
  },
  6074: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      d: () => Kr,
      e: () => sr
    });
    var pr = tr(6077);

    function sr(rr) {
      return "none" !== rr
    }

    function Kr(rr, Lr) {
      if (!rr) return "none";
      switch (Lr) {
        case pr.lb.Drawn:
          return "drawn";
        case pr.lb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Cr(rr) {
      return "drawn" === rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);