<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");

$file = 'data.json';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    if (file_exists($file)) {
        $content = file_get_contents($file);
        echo $content ? $content : "[]";
    } else {
        echo json_encode([]);
    }
} elseif ($method === 'POST') {
    $json = file_get_contents('php://input');
    $data = json_decode($json);

    if ($data !== null) {
        if (file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT))) {
            echo json_encode(["status" => "success", "message" => "Data saved"]);
        } else {
            http_response_code(500);
            echo json_encode(["status" => "error", "message" => "Write permission denied"]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid JSON"]);
    }
}
?>