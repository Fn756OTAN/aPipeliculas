import { Router, Request, Response } from "express";
import { characters } from "../data/characters";

const router = Router();

// GET /api/characters - Get all characters with optional filters
router.get("/", (req: Request, res: Response) => {
  let result = [...characters];

  const { role, status, affiliation, season, search } = req.query;

  if (role) {
    result = result.filter((c) => c.role === role);
  }
  if (status) {
    result = result.filter((c) => c.status === status);
  }
  if (affiliation) {
    result = result.filter((c) => c.affiliation === affiliation);
  }
  if (season) {
    result = result.filter((c) => c.seasons.includes(Number(season)));
  }
  if (search) {
    const q = (search as string).toLowerCase();
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.actor.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }

  res.json({
    success: true,
    total: result.length,
    data: result,
  });
});

// GET /api/characters/stats - Get series statistics
router.get("/stats", (_req: Request, res: Response) => {
  const totalKills = characters.reduce((acc, c) => acc + (c.killCount || 0), 0);
  const byRole = characters.reduce((acc, c) => {
    acc[c.role] = (acc[c.role] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byStatus = characters.reduce((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const byAffiliation = characters.reduce((acc, c) => {
    acc[c.affiliation] = (acc[c.affiliation] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topKillers = characters
    .filter((c) => c.killCount !== undefined)
    .sort((a, b) => (b.killCount || 0) - (a.killCount || 0))
    .slice(0, 5)
    .map((c) => ({ name: c.name, killCount: c.killCount }));

  res.json({
    success: true,
    data: {
      totalCharacters: characters.length,
      totalKills,
      byRole,
      byStatus,
      byAffiliation,
      topKillers,
      seasons: 3,
    },
  });
});

// GET /api/characters/:id - Get single character
router.get("/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  const character = characters.find((c) => c.id === id);

  if (!character) {
    res.status(404).json({
      success: false,
      message: `Character with id ${id} not found`,
    });
    return;
  }

  res.json({
    success: true,
    data: character,
  });
});

// GET /api/characters/season/:number - Get characters by season
router.get("/season/:number", (req: Request, res: Response) => {
  const seasonNum = parseInt(req.params.number);

  if (seasonNum < 1 || seasonNum > 3) {
    res.status(400).json({
      success: false,
      message: "Season must be between 1 and 3",
    });
    return;
  }

  const result = characters.filter((c) => c.seasons.includes(seasonNum));

  res.json({
    success: true,
    season: seasonNum,
    total: result.length,
    data: result,
  });
});

export default router;
