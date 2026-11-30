export const id = 106;
export const ids = [106];
export const modules = {
  5932: (ss, Qs, fs) => {
    fs.d(Qs, {
      $b: () => Ys,
      A: () => Ps,
      Ab: () => zs,
      B: () => ks,
      Db: () => qs,
      F: () => Cs,
      Fb: () => Vs,
      G: () => Ks,
      Gb: () => ms,
      J: () => ls,
      Jb: () => ys,
      M: () => Ts,
      N: () => Ds,
      Nb: () => ts,
      Ob: () => ds,
      R: () => cs,
      Sb: () => is,
      T: () => QQ,
      U: () => as,
      Ub: () => Ws,
      W: () => Bs,
      Xb: () => Es,
      _: () => Hs,
      bc: () => gs,
      cb: () => Us,
      e: () => ns,
      eb: () => Fs,
      ec: () => Zs,
      gb: () => Gs,
      hb: () => vs,
      hc: () => Ls,
      i: () => es,
      ib: () => Ms,
      jb: () => As,
      kc: () => Rs,
      lb: () => rs,
      m: () => Ss,
      mb: () => Is,
      mc: () => ws,
      o: () => Ns,
      ob: () => ps,
      oc: () => sQ,
      s: () => os,
      sb: () => us,
      tb: () => xs,
      v: () => Os,
      vb: () => Xs,
      w: () => hs,
      xb: () => bs
    });
    const Ts = 32,
      ws = 33.333333333333336,
      Ds = {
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
      Ks = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      ls = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Fs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      vs = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Us = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      Hs = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      as = 14,
      Bs = {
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
      Os = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      As = 8,
      Ms = 1,
      ys = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      es = 6,
      ns = 1,
      Ns = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      cs = {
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
      Gs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Cs = {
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
      ks = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hs = 4,
      Zs = 4,
      Ls = 65535,
      ds = {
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
      ts = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      rs = 88,
      us = 0,
      Is = 24,
      ps = 48,
      xs = 80,
      qs = {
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
      ms = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      is = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Vs = {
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
      Es = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      zs = 65535,
      Ys = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      gs = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      bs = 2,
      Ws = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Xs = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Rs = {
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
      Ps = {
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
      os = {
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
      Ss = 8,
      sQ = {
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
      QQ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5926: (ss, Qs, fs) => {
    fs.d(Qs, {
      $c: () => Ts.Db,
      $d: () => Vs,
      Ac: () => Ts.lb,
      B: () => Ts.s,
      Ce: () => qs,
      Db: () => Ts.U,
      Dc: () => Ts.mb,
      Dd: () => Ts.ec,
      E: () => vs,
      Ee: () => xs,
      F: () => Ts.v,
      Fd: () => Ts.hc,
      Gb: () => wQ,
      Gd: () => Ts.mc,
      Hb: () => KQ,
      Hc: () => Ts.ob,
      Ic: () => Ts.sb,
      Ie: () => ps,
      J: () => fQ,
      K: () => Ts.w,
      Kd: () => Ds,
      Lb: () => Ts.W,
      Le: () => Fs,
      Mc: () => Ts.tb,
      Ne: () => ms,
      O: () => os,
      Od: () => ys,
      Pb: () => Ts.eb,
      Qc: () => Ts.Ab,
      Qd: () => aQ,
      R: () => Ts.F,
      Rb: () => ws.e,
      Re: () => NQ,
      U: () => Ts.G,
      Ub: () => hs,
      Uc: () => eQ,
      Ud: () => Es,
      Ue: () => Os,
      Wb: () => is,
      X: () => Ts.J,
      Xc: () => OQ,
      Xd: () => Ys,
      Y: () => Hs,
      Z: () => ns,
      Zc: () => FQ,
      _b: () => rs,
      ad: () => Ts.Fb,
      b: () => DQ,
      bb: () => Ts.M,
      be: () => Ws,
      cc: () => ds,
      dd: () => Ts.Gb,
      e: () => Ms,
      eb: () => Ts.N,
      fe: () => gs,
      gc: () => Ts.gb,
      gd: () => QQ,
      h: () => As,
      hc: () => us,
      i: () => BQ,
      ib: () => zs,
      id: () => Ts.Nb,
      j: () => Zs,
      jc: () => Gs,
      je: () => Rs,
      kc: () => UQ,
      kd: () => Ts.Ob,
      l: () => ks,
      mb: () => vQ,
      nd: () => Ts.Sb,
      ne: () => Xs,
      oc: () => Ns,
      p: () => Ts.m,
      pb: () => Us,
      pc: () => AQ,
      pd: () => Ts.Xb,
      q: () => MQ,
      r: () => ts,
      re: () => HQ,
      sb: () => Ts.R,
      sc: () => ws.k,
      tb: () => bs,
      td: () => Ts.$b,
      u: () => Ks,
      ud: () => Ts.bc,
      v: () => Is,
      vc: () => es,
      vd: () => as,
      ve: () => nQ,
      we: () => cs,
      xb: () => TQ,
      xc: () => lQ,
      y: () => yQ,
      z: () => sQ,
      zb: () => Ss,
      zd: () => Ls,
      ze: () => Ps
    });
    var Ts = fs(5932),
      ws = fs(3480);
    const Ds = Math.round(1e3 / Ts.mc),
      Ks = 4,
      ls = 2;

    function Fs() {
      return crypto.getRandomValues(new Uint32Array(ls))
    }
    const vs = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Us = 16,
      Hs = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      as = 3,
      Bs = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Os(ss) {
      return (ss.nametagsHidden ? Cs.NametagsHidden : 0) | (ss.crouchToggle ? Cs.CrouchToggle : 0) | (ss.bhopDisabled ? Cs.BhopDisabled : 0) | (ss.disableBobbing ? Cs.DisableBobbing : 0) | (ss.hitFreezeOff ? Cs.HitFreezeOff : 0) | (ss.hitFreezeFull ? Cs.HitFreezeFull : 0) | (null !== ss.ezTowering ? Cs.EzTowering : 0) | ("jump" === ss.ezTowering ? Cs.EzTowerJump : 0) | (ss.ezBridging ? Cs.EzBridging : 0) | (ss.showChunkBorders ? Cs.ShowChunkBorders : 0) | (ss.touchWalk ? Cs.TouchWalk : 0) | (ss.edgeGuard ? Cs.EdgeGuard : 0) | (ss.edgeGuardLong ? Cs.EdgeGuardLong : 0)
    }
    const As = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Ms = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      ys = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      es = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      ns = 5,
      Ns = 4294967295;

    function cs(ss) {
      const Qs = {
        off: 0,
        lit: Bs.CellLight,
        all: Bs.CellLight | Bs.CellLightUnlit
      } [ss.cellLight];
      return (ss.showFog ? Bs.ShowFog : 0) | (ss.lighting ? Bs.Lighting : 0) | (ss.chunkFade ? Bs.ChunkFade : 0) | Qs
    }
    const Gs = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Cs = {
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
      ks = {
        Release: 1,
        KeepTouches: 2
      },
      hs = {
        Point: 1,
        Stamped: 2
      },
      Zs = {
        Add: 1,
        Clear: 2
      },
      Ls = 1,
      ds = 8,
      ts = 16777215,
      rs = 4,
      us = {
        Resume: 1
      },
      Is = {
        Held: 1
      };

    function ps(ss, Qs) {
      return (ss | Qs << 8) >>> 0
    }

    function xs(ss) {
      return 255 & ss
    }

    function qs(ss) {
      return ss >>> 8
    }

    function ms(ss) {
      return ss + 3 & -4
    }
    const is = 16777216,
      Vs = 20;
    const Es = 8,
      zs = 8,
      Ys = 16777216,
      gs = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      bs = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      Ws = 16,
      Xs = {
        Lost: 0,
        Gone: 1
      },
      Rs = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function Ps(ss) {
      return ss === Rs.WorldgenSeed || ss === Rs.Generate
    }
    const os = 4,
      Ss = 99,
      sQ = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      QQ = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      fQ = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      TQ = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      wQ = 12,
      DQ = 16,
      KQ = 4,
      lQ = 12,
      FQ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      vQ = 4,
      UQ = 8,
      HQ = 8,
      aQ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      BQ = {
        Crit: 1,
        HitSelf: 2
      },
      OQ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      AQ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      MQ = 12,
      yQ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      eQ = 67108864;

    function nQ(ss) {
      for (const [Qs, fs] of Object.entries(Ts.s))
        if (fs === ss) return Qs;
      return `Unknown${ss}`
    }

    function NQ(ss) {
      return {
        status: ss[Ts.N.Status],
        lastError: ss[Ts.N.LastError],
        lastErrorDetail: ss[Ts.N.LastErrorDetail],
        errorCount: ss[Ts.N.ErrorCount],
        frameIndex: ss[Ts.N.FrameIndex],
        tickIndex: ss[Ts.N.TickIndex],
        renderPending: ss[Ts.N.RenderPending],
        firstView: ss[Ts.N.FirstView],
        chunksCancelled: ss[Ts.N.ChunksCancelled]
      }
    }
  },
  5918: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => Ds,
      f: () => ws
    });
    var Ts = fs(5926);

    function ws(ss) {
      return "none" !== ss
    }

    function Ds(ss, Qs) {
      if (!ss) return "none";
      switch (Qs) {
        case Ts.X.Drawn:
          return "drawn";
        case Ts.X.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Ks(ss) {
      return "drawn" === ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);