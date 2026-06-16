<?php

/**
 * Guards against SQL-injection-prone raw query constructs creeping into the
 * codebase. Laravel's query builder binds all values passed through normal
 * where()/whereIn()/etc. calls, but the "raw" family of methods inserts
 * strings verbatim — the moment one of those strings contains unsanitised
 * user input, it's a SQL injection. This app has no legitimate need for any
 * of them, so we simply forbid them outright.
 */
test('app code contains no raw SQL constructs', function () {
    $forbidden = [
        'DB::raw(',
        'DB::statement(',
        'DB::unprepared(',
        '::raw(',
        '->whereRaw(',
        '->orWhereRaw(',
        '->havingRaw(',
        '->orHavingRaw(',
        '->orderByRaw(',
        '->groupByRaw(',
        '->selectRaw(',
    ];

    $offenders = [];
    $appDir = __DIR__.'/../../app';

    $files = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($appDir, FilesystemIterator::SKIP_DOTS)
    );

    foreach ($files as $file) {
        if ($file->getExtension() !== 'php') {
            continue;
        }

        $contents = file_get_contents($file->getPathname());

        foreach ($forbidden as $pattern) {
            if (str_contains($contents, $pattern)) {
                $offenders[] = "{$file->getPathname()} uses {$pattern}";
            }
        }
    }

    expect($offenders)->toBe([]);
});
