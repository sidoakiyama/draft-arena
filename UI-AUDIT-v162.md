# v16.2 — Camera composition study
Fixes v16.1 regression assertion: team identification moved from left border to bottom border. The check now requires a visible bottom border and distinct side colors, not removal of the requirement.
Three comparable playable compositions with existing assets and unchanged simulation:
- standard (default): familiar two horizontal rows, equal scale.
- depth (?camera=depth): narrower distant enemy formation, larger foreground allies.
- duel (?camera=duel): desktop opposed vertical columns, compact depth fallback on smaller viewports.
References as design archetypes, not copied artwork: tabletop miniatures' opposing formations and turn-based RPG battle staging. No user preference or human quality claim. Preserve default until actual screenshots and feedback support promotion.
Browser checks compare identical state, six character alignment, spell geometry and team positions; capture 320x660, 390x844, 1280x900. These checks are pending when committed.
