<?php

require_once __DIR__ . "/../../config/database.php";

class Request
{
    private PDO $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->connect();
    }

    public function getByUserId(int $userId): array
    {
        $sql = "SELECT * FROM requests WHERE user_id = ? ORDER BY created_at DESC";
        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$userId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getByTechnicianId(int $techId): array
    {
        $sql = "SELECT r.*, u.full_name as requester_name 
                FROM requests r 
                JOIN users u ON r.user_id = u.id 
                WHERE r.technician_id = ? 
                ORDER BY r.created_at DESC";
        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$techId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getAllRequests(): array
    {
        $sql = "SELECT r.*, u.full_name as requester_name 
                FROM requests r 
                JOIN users u ON r.user_id = u.id 
                ORDER BY r.created_at DESC";
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create(array $data): bool
    {
        $sql = "INSERT INTO requests (user_id, equipment_name, description, status) VALUES (?, ?, ?, ?)";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([
            $data['user_id'],
            $data['equipment_name'],
            $data['description'],
            $data['status'] ?? 'Pending'
        ]);
    }

    public function updateStatus(int $requestId, string $status): bool
    {
        $sql = "UPDATE requests SET status = ? WHERE id = ?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$status, $requestId]);
    }

    public function assignTechnician(int $requestId, int $techId): bool
    {
        $sql = "UPDATE requests SET technician_id = ?, status = 'Assigned' WHERE id = ?";
        $stmt = $this->conn->prepare($sql);
        return $stmt->execute([$techId, $requestId]);
    }
}