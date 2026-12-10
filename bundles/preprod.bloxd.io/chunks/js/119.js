export const id = 119;
export const ids = [119, 120];
export const modules = {
  7003: (rr, Wr, or) => {
    or.d(Wr, {
      $b: () => qr,
      Ab: () => Jr,
      B: () => dr,
      Bb: () => tr,
      F: () => mr,
      Fb: () => vr,
      Gb: () => er,
      H: () => Vr,
      Hb: () => zr,
      I: () => lr,
      L: () => rW,
      Lb: () => Dr,
      M: () => Sr,
      N: () => Er,
      Nb: () => Or,
      Q: () => nr,
      Rb: () => wr,
      U: () => Xr,
      Ub: () => Ir,
      Vb: () => Tr,
      X: () => Rr,
      Y: () => Qr,
      Yb: () => Mr,
      ab: () => gr,
      b: () => Kr,
      dc: () => Hr,
      e: () => pr,
      eb: () => Ur,
      g: () => Pr,
      hb: () => Nr,
      hc: () => Ar,
      i: () => Lr,
      jb: () => kr,
      kc: () => fr,
      m: () => ir,
      nb: () => cr,
      o: () => Br,
      oc: () => sr,
      p: () => Cr,
      pc: () => xr,
      qb: () => br,
      t: () => yr,
      tb: () => hr,
      tc: () => jr,
      u: () => ar,
      vb: () => Gr,
      w: () => Fr,
      wb: () => Yr,
      x: () => Zr,
      xb: () => ur
    });
    const mr = 32,
      xr = 33.333333333333336,
      Vr = {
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
      Zr = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      dr = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Rr = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      gr = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Xr = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      nr = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Sr = 14,
      Er = {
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
      Nr = 8,
      Ur = 1,
      zr = {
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
      Dr = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      pr = 6,
      Kr = 1,
      Lr = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      lr = {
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
      Qr = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Fr = {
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
      ar = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Cr = 4,
      Ar = 4,
      fr = 65535,
      wr = {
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
      Or = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      kr = 88,
      hr = 0,
      cr = 24,
      br = 48,
      Gr = 80,
      tr = {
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
      er = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ir = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      vr = {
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
      Mr = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Jr = 65535,
      qr = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Hr = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ur = 2,
      Tr = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Yr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      sr = {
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
      yr = {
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
      ir = {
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
      Pr = 8,
      jr = {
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
      rW = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6995: (rr, Wr, or) => {
    or.d(Wr, {
      $b: () => mr.X,
      $d: () => ur,
      Ab: () => Mr,
      Ac: () => EW,
      Bc: () => xr.l,
      Bd: () => Sr,
      Ce: () => br,
      D: () => Zr,
      Dc: () => Dr,
      Dd: () => Ar,
      Eb: () => dW,
      Ed: () => mr.hc,
      F: () => hr,
      Fb: () => Xr,
      Ge: () => cr,
      H: () => NW,
      Hc: () => VW,
      Ib: () => mr.I,
      Id: () => mr.kc,
      Ie: () => Rr,
      J: () => Pr,
      Jc: () => mr.jb,
      Je: () => tr,
      Kb: () => Hr,
      Kc: () => mr.nb,
      Ke: () => DW,
      Ld: () => mr.pc,
      N: () => mr.m,
      Nc: () => mr.qb,
      Ob: () => WW,
      Od: () => Vr,
      Oe: () => Br,
      Q: () => gr,
      Qd: () => zr,
      Rb: () => ir,
      Rc: () => mr.tb,
      Sd: () => XW,
      Tc: () => mr.vb,
      Td: () => vr,
      U: () => mr.o,
      Ub: () => mr.M,
      Uc: () => mr.Ab,
      Wc: () => UW,
      Wd: () => Jr,
      Xb: () => oW,
      Y: () => rW,
      Zb: () => xW,
      Zc: () => SW,
      Zd: () => Ir,
      _b: () => mr.N,
      ab: () => mr.p,
      bb: () => yr,
      bd: () => ZW,
      cb: () => mr.w,
      cc: () => xr.e,
      ce: () => qr,
      d: () => mW,
      e: () => Ur,
      ed: () => mr.Bb,
      fc: () => ar,
      gb: () => mr.x,
      ge: () => Yr,
      h: () => Nr,
      hc: () => er,
      id: () => mr.Fb,
      ie: () => Tr,
      jd: () => mr.Gb,
      kb: () => mr.B,
      kc: () => Or,
      ke: () => gW,
      l: () => nW,
      ld: () => jr,
      nc: () => fr,
      ne: () => zW,
      o: () => Cr,
      ob: () => nr,
      oc: () => mr.Y,
      od: () => mr.Nb,
      pb: () => pr,
      pd: () => mr.Rb,
      q: () => Fr,
      qe: () => Lr,
      rd: () => mr.Ub,
      sc: () => kr,
      sd: () => mr.Yb,
      t: () => mr.g,
      tb: () => mr.F,
      tc: () => lr,
      uc: () => RW,
      ue: () => sr,
      w: () => BW,
      wb: () => mr.H,
      wc: () => Kr,
      wd: () => mr.$b,
      yd: () => mr.dc,
      ye: () => Gr,
      z: () => wr
    });
    var mr = or(7003),
      xr = or(3903);
    const Vr = Math.round(1e3 / mr.pc),
      Zr = 4,
      dr = 2;

    function Rr() {
      return crypto.getRandomValues(new Uint32Array(dr))
    }
    const gr = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Xr = 16,
      nr = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Sr = 3,
      Er = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Br(rr) {
      return (rr.nametagsHidden ? Qr.NametagsHidden : 0) | (rr.crouchToggle ? Qr.CrouchToggle : 0) | (rr.bhopDisabled ? Qr.BhopDisabled : 0) | (rr.disableBobbing ? Qr.DisableBobbing : 0) | (null !== rr.ezTowering ? Qr.EzTowering : 0) | ("jump" === rr.ezTowering ? Qr.EzTowerJump : 0) | (rr.ezBridging ? Qr.EzBridging : 0) | (rr.showChunkBorders ? Qr.ShowChunkBorders : 0) | (rr.touchWalk ? Qr.TouchWalk : 0) | (rr.edgeGuard ? Qr.EdgeGuard : 0) | (rr.edgeGuardLong ? Qr.EdgeGuardLong : 0)
    }
    const Nr = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Ur = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      zr = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Dr = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      pr = 5,
      Kr = 4294967295;

    function Lr(rr) {
      const Wr = {
        off: 0,
        lit: Er.CellLight,
        all: Er.CellLight | Er.CellLightUnlit
      } [rr.cellLight];
      return (rr.showFog ? Er.ShowFog : 0) | (rr.lighting ? Er.Lighting : 0) | (rr.chunkFade ? Er.ChunkFade : 0) | Wr
    }
    const lr = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Qr = {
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
        All: 2047
      },
      Fr = {
        Release: 1,
        KeepTouches: 2
      },
      ar = {
        Point: 1,
        Stamped: 2
      },
      Cr = {
        Add: 1,
        Clear: 2
      },
      Ar = 1,
      fr = 8,
      wr = 16777215,
      Or = 4,
      kr = {
        Resume: 1
      },
      hr = {
        Held: 1
      };

    function cr(rr, Wr) {
      return (rr | Wr << 8) >>> 0
    }

    function br(rr) {
      return 255 & rr
    }

    function Gr(rr) {
      return rr >>> 8
    }

    function tr(rr) {
      return rr + 3 & -4
    }
    const er = 16777216,
      Ir = 20;
    const vr = 8,
      Mr = 8,
      Jr = 16777216,
      qr = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Hr = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      ur = 16,
      Tr = {
        Lost: 0,
        Gone: 1
      },
      Yr = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function sr(rr) {
      return rr === Yr.WorldgenSeed || rr === Yr.Generate
    }
    const yr = 4,
      ir = 99,
      Pr = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      jr = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      rW = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      WW = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      oW = 12,
      mW = 16,
      xW = 4,
      VW = 12,
      ZW = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      dW = 4,
      RW = 8,
      gW = 8,
      XW = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      nW = {
        Crit: 1,
        HitSelf: 2
      },
      SW = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      EW = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      BW = 12,
      NW = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      UW = 67108864;

    function zW(rr) {
      for (const [Wr, or] of Object.entries(mr.m))
        if (or === rr) return Wr;
      return `Unknown${rr}`
    }

    function DW(rr) {
      return {
        status: rr[mr.H.Status],
        lastError: rr[mr.H.LastError],
        lastErrorDetail: rr[mr.H.LastErrorDetail],
        errorCount: rr[mr.H.ErrorCount],
        frameIndex: rr[mr.H.FrameIndex],
        tickIndex: rr[mr.H.TickIndex],
        renderPending: rr[mr.H.RenderPending],
        firstView: rr[mr.H.FirstView],
        chunksCancelled: rr[mr.H.ChunksCancelled]
      }
    }
  },
  6992: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      h: () => Vr,
      i: () => xr
    });
    var mr = or(6995);

    function xr(rr) {
      return "none" !== rr
    }

    function Vr(rr, Wr) {
      if (!rr) return "none";
      switch (Wr) {
        case mr.kb.Drawn:
          return "drawn";
        case mr.kb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Zr(rr) {
      return "drawn" === rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);